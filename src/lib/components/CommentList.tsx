'use client';

import React, { useMemo } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import FormControl from '@mui/material/FormControl';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import SortRoundedIcon from '@mui/icons-material/SortRounded';
import { useTheme } from '@mui/material/styles';
import { CommentSortOption, NormalizedComment } from '../types';
import { useCommentContext } from '../context/CommentContext';
import { CommentComposer } from './CommentComposer';
import { CommentItem } from './CommentItem';

export const CommentList: React.FC = () => {
  const {
    comments,
    config,
    labels,
    styles,
    classes,
    renderers,
    sortBy,
    setSortBy,
    searchQuery,
    setSearchQuery,
    hasMore,
    isLoadingMore,
    onLoadMore,
  } = useCommentContext();

  const theme = useTheme();

  const handleSortChange = (event: SelectChangeEvent<CommentSortOption>) => {
    setSortBy(event.target.value as CommentSortOption);
  };

  // Filter comments when searchQuery is non-empty (preserving parent context for matching replies)
  const visibleComments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return comments;

    function filterTree(nodes: NormalizedComment[]): NormalizedComment[] {
      const result: NormalizedComment[] = [];
      for (const node of nodes) {
        const filteredReplies = node.replies ? filterTree(node.replies) : [];
        const matchesSelf =
          node.content.toLowerCase().includes(q) ||
          node.author.name.toLowerCase().includes(q);
        if (matchesSelf || filteredReplies.length > 0) {
          result.push({
            ...node,
            replies: filteredReplies,
          });
        }
      }
      return result;
    }

    return filterTree(comments);
  }, [comments, searchQuery]);

  // Calculate total comments
  const countComments = (list: typeof comments): number => {
    return list.reduce(
      (acc, c) => acc + 1 + (c.replies ? countComments(c.replies) : 0),
      0
    );
  };

  const totalCount = countComments(comments);

  const showTopComposer =
    config.composerPosition === 'top' || config.composerPosition === 'both';
  const showBottomComposer =
    config.composerPosition === 'bottom' || config.composerPosition === 'both';

  return (
    <Box sx={{ width: '100%' }}>
      {/* Header Bar */}
      <Box
        className={classes.header}
        sx={[
          {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            pb: 1.5,
            mb: 2,
            borderBottom: '1px solid',
            borderColor: 'divider',
          },
          styles.header,
        ] as any}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography
            variant="h6"
            className={classes.title}
            sx={[
              {
                fontWeight: 700,
                fontSize: '1.15rem',
                letterSpacing: '-0.01em',
              },
              styles.title,
            ] as any}
          >
            {labels.title}
          </Typography>
          <Typography
            variant="body2"
            className={classes.countBadge}
            sx={[
              {
                fontWeight: 600,
                color: 'text.secondary',
                bgcolor: 'action.hover',
                px: 1,
                py: 0.2,
                borderRadius: 3,
                fontSize: '0.75rem',
              },
              styles.countBadge,
            ] as any}
          >
            {totalCount}
          </Typography>
        </Box>

        {/* Controls: Search & Sort */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
          {config.showSearchControl && (
            <TextField
              size="small"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={labels.searchPlaceholder}
              className={classes.searchInput}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchRoundedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: searchQuery ? (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search"
                        sx={{ p: 0.25 }}
                      >
                        <CloseRoundedIcon sx={{ fontSize: 14 }} />
                      </IconButton>
                    </InputAdornment>
                  ) : null,
                },
              }}
              sx={[
                {
                  width: { xs: 150, sm: 200 },
                  '& .MuiOutlinedInput-root': {
                    borderRadius: 2,
                    fontSize: '0.8rem',
                  },
                  '& .MuiOutlinedInput-input': {
                    py: 0.6,
                  },
                },
                styles.searchInput,
              ] as any}
            />
          )}

          {/* Sort Control */}
          {config.showSortControl && (
            <FormControl size="small" sx={[styles.sortSelect] as any}>
              <Select
                value={sortBy}
                onChange={handleSortChange}
                displayEmpty
                renderValue={(val) => (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <SortRoundedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
                    <Typography variant="caption" sx={{ fontWeight: 600 }}>
                      {val === 'newest'
                        ? labels.sortNewest
                        : val === 'oldest'
                        ? labels.sortOldest
                        : labels.sortPopular}
                    </Typography>
                  </Box>
                )}
                sx={{
                  borderRadius: 2,
                  fontSize: '0.8rem',
                  '& .MuiSelect-select': {
                    py: 0.5,
                    pr: '28px !important',
                  },
                }}
              >
                <MenuItem value="newest" dense>
                  {labels.sortNewest}
                </MenuItem>
                <MenuItem value="oldest" dense>
                  {labels.sortOldest}
                </MenuItem>
                <MenuItem value="mostUpvoted" dense>
                  {labels.sortPopular}
                </MenuItem>
                <MenuItem value="mostReplies" dense>
                  Most replies
                </MenuItem>
              </Select>
            </FormControl>
          )}
        </Box>
      </Box>

      {/* Top Composer */}
      {showTopComposer && <CommentComposer />}

      {/* Comment Items or Empty State */}
      {visibleComments.length === 0 ? (
        searchQuery.trim() ? (
          <Box
            className={classes.emptyState}
            sx={[
              {
                py: 4,
                px: 2,
                textAlign: 'center',
                borderRadius: 3,
                border: '1px dashed',
                borderColor: 'divider',
                my: 2,
              },
              styles.emptyState,
            ] as any}
          >
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              {labels.noSearchResults}
            </Typography>
          </Box>
        ) : renderers.emptyState ? (
          <>{renderers.emptyState()}</>
        ) : (
          <Box
            className={classes.emptyState}
            sx={[
              {
                py: 6,
                px: 2,
                textAlign: 'center',
                bgcolor:
                  theme.palette.mode === 'dark'
                    ? 'rgba(255,255,255,0.02)'
                    : 'rgba(0,0,0,0.01)',
                borderRadius: 3,
                border: '1px dashed',
                borderColor: 'divider',
                my: 2,
              },
              styles.emptyState,
            ] as any}
          >
            <ChatBubbleOutlineRoundedIcon
              sx={{ fontSize: 40, color: 'text.disabled', mb: 1, opacity: 0.6 }}
            />
            <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
              {labels.noComments}
            </Typography>
          </Box>
        )
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
          {visibleComments.map((comment) => (
            <CommentItem key={comment.id} comment={comment} />
          ))}

          {/* Top-level Pagination: Load More Comments */}
          {hasMore && onLoadMore && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
              <Button
                variant="outlined"
                size="small"
                disabled={isLoadingMore}
                onClick={() => onLoadMore()}
                className={classes.loadMoreButton}
                startIcon={
                  isLoadingMore ? <CircularProgress size={14} color="inherit" /> : undefined
                }
                sx={[
                  {
                    textTransform: 'none',
                    borderRadius: 2,
                    fontWeight: 600,
                    px: 2.5,
                  },
                  styles.loadMoreButton,
                ] as any}
              >
                {isLoadingMore ? labels.loadingMore : labels.loadMoreComments}
              </Button>
            </Box>
          )}
        </Box>
      )}

      {/* Bottom Composer */}
      {showBottomComposer && (
        <Box sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}>
          <CommentComposer />
        </Box>
      )}
    </Box>
  );
};
