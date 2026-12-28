'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { normalizeComment } from '../schema/normalize.helper';
import { resolveSchemaMapping } from '../schema/resolve-schema.helper';
import type {
  CommentAttachment,
  CommentAuthor,
  CommentSortOption,
  NormalizedComment,
} from '../types/comment.type';
import type { CommentFieldMapping, CommentSchemaPreset } from '../types/schema.type';
import { sortCommentTree } from './sort.helper';
import {
  buildCommentTree,
  deleteCommentInTree,
  insertCommentInTree,
  updateCommentInTree,
} from './tree-ops.helper';

export interface UseCommentTreeOptions<T = Record<string, unknown>> {
  initialData?: T[];
  schema?: CommentFieldMapping<T> | CommentSchemaPreset;
  enableNesting?: boolean;
  maxDepth?: number;
  sortBy?: CommentSortOption;
  currentUser?: CommentAuthor;
  onError?: (error: unknown) => void;
}

export function useCommentTree<T = Record<string, unknown>>({
  initialData = [],
  schema,
  enableNesting = true,
  maxDepth = Infinity,
  sortBy = 'newest',
  currentUser,
  onError,
}: UseCommentTreeOptions<T>) {
  const fieldMapping = useMemo(() => resolveSchemaMapping<T>(schema), [schema]);

  const initialTree = useMemo(() => {
    const normalized = initialData.map((item) => normalizeComment(item, fieldMapping, 0));
    if (!enableNesting) {
      return normalized;
    }
    return buildCommentTree(normalized, maxDepth);
  }, [initialData, fieldMapping, enableNesting, maxDepth]);

  const [tree, setTree] = useState<NormalizedComment<T>[]>(initialTree);
  const [currentSort, setCurrentSort] = useState<CommentSortOption>(sortBy);
  const treeRef = useRef(tree);

  useEffect(() => {
    treeRef.current = tree;
  }, [tree]);

  const runOptimistic = useCallback(
    async <R>(mutate: () => void, remoteAction?: () => Promise<R> | R): Promise<R | undefined> => {
      const snapshot = treeRef.current;
      mutate();
      if (!remoteAction) return undefined;
      try {
        return await remoteAction();
      } catch (err) {
        setTree(snapshot);
        onError?.(err);
        throw err;
      }
    },
    [onError]
  );

  const sortedTree = useMemo(() => sortCommentTree(tree, currentSort), [tree, currentSort]);

  const addComment = (
    content: string,
    parentId: string | null = null,
    author: CommentAuthor = currentUser || { id: 'anonymous', name: 'Anonymous' },
    attachments?: CommentAttachment[]
  ): NormalizedComment<T> => {
    const newComment: NormalizedComment<T> = {
      id:
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `cmt-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      parentId,
      content,
      createdAt: new Date(),
      author,
      reactions: [],
      voteScore: 0,
      userVote: null,
      attachments: attachments && attachments.length > 0 ? attachments : undefined,
      depth: 0,
      replies: [],
    };

    setTree((prev) => insertCommentInTree(prev, newComment, parentId, maxDepth));
    return newComment;
  };

  const editComment = (id: string, newContent: string) => {
    setTree((prev) =>
      updateCommentInTree(prev, id, (c) => ({
        ...c,
        content: newContent,
        updatedAt: new Date(),
      }))
    );
  };

  const deleteComment = (id: string, softDelete = true) => {
    setTree((prev) => deleteCommentInTree(prev, id, softDelete));
  };

  const reactToComment = (
    id: string,
    emoji: string,
    user: CommentAuthor = currentUser || { id: 'current', name: 'You' }
  ) => {
    setTree((prev) =>
      updateCommentInTree(prev, id, (c) => {
        const reactions = [...(c.reactions || [])];
        const existingIdx = reactions.findIndex((r) => r.emoji === emoji);

        if (existingIdx >= 0) {
          const r = reactions[existingIdx];
          if (r.hasReacted) {
            const newCount = r.count - 1;
            if (newCount <= 0) {
              reactions.splice(existingIdx, 1);
            } else {
              reactions[existingIdx] = {
                ...r,
                count: newCount,
                hasReacted: false,
                users: (r.users || []).filter((u) =>
                  typeof u === 'string' ? u !== user.id : u.id !== user.id
                ),
              };
            }
          } else {
            reactions[existingIdx] = {
              ...r,
              count: r.count + 1,
              hasReacted: true,
              users: [...(r.users || []), user],
            };
          }
        } else {
          reactions.push({
            emoji,
            count: 1,
            hasReacted: true,
            users: [user],
          });
        }

        return { ...c, reactions };
      })
    );
  };

  const pinComment = (id: string) => {
    setTree((prev) =>
      updateCommentInTree(prev, id, (c) => ({
        ...c,
        isPinned: !c.isPinned,
      }))
    );
  };

  const voteComment = (id: string, direction: 'up' | 'down') => {
    setTree((prev) =>
      updateCommentInTree(prev, id, (c) => {
        const currentScore = c.voteScore ?? 0;
        const prevVote = c.userVote ?? null;
        if (prevVote === direction) {
          return {
            ...c,
            userVote: null,
            voteScore: currentScore + (direction === 'up' ? -1 : 1),
          };
        }
        const delta = prevVote === null ? (direction === 'up' ? 1 : -1) : direction === 'up' ? 2 : -2;
        return {
          ...c,
          userVote: direction,
          voteScore: currentScore + delta,
        };
      })
    );
  };

  const totalComments = useMemo(() => {
    function count(nodes: NormalizedComment<T>[]): number {
      return nodes.reduce((acc, node) => acc + 1 + (node.replies ? count(node.replies) : 0), 0);
    }
    return count(tree);
  }, [tree]);

  return {
    comments: sortedTree,
    rawTree: tree,
    setTree,
    sortBy: currentSort,
    setSortBy: setCurrentSort,
    addComment,
    editComment,
    deleteComment,
    reactToComment,
    voteComment,
    pinComment,
    runOptimistic,
    totalComments,
  };
}
