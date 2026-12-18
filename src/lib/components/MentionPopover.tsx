'use client';

import React from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import ListItemAvatar from '@mui/material/ListItemAvatar';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import MenuList from '@mui/material/MenuList';
import Paper from '@mui/material/Paper';
import Popper from '@mui/material/Popper';
import Typography from '@mui/material/Typography';
import { CommentMentionUser } from '../types';
import { getInitials, stringToColor } from '../utils/avatarUtils';

export interface MentionPopoverProps {
  open: boolean;
  anchorEl: HTMLElement | null;
  users: CommentMentionUser[];
  activeIndex: number;
  onSelect: (user: CommentMentionUser) => void;
}

export const MentionPopover: React.FC<MentionPopoverProps> = ({
  open,
  anchorEl,
  users,
  activeIndex,
  onSelect,
}) => {
  if (!open || !anchorEl || users.length === 0) {
    return null;
  }

  return (
    <Popper
      open={open}
      anchorEl={anchorEl}
      placement="bottom-start"
      sx={{ zIndex: (theme) => theme.zIndex.modal + 1 }}
    >
      <Paper
        elevation={6}
        sx={{
          mt: 0.5,
          minWidth: 220,
          maxWidth: 320,
          maxHeight: 220,
          overflowY: 'auto',
          borderRadius: 2,
          border: '1px solid',
          borderColor: 'divider',
        }}
      >
        <MenuList dense disablePadding sx={{ py: 0.5 }}>
          {users.map((user, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <MenuItem
                key={user.id}
                selected={isSelected}
                onMouseDown={(e) => {
                  // Prevent textarea blur before selection completes
                  e.preventDefault();
                  onSelect(user);
                }}
                sx={{ px: 1.5, py: 0.75 }}
              >
                <ListItemAvatar sx={{ minWidth: 36 }}>
                  <Avatar
                    src={user.avatarUrl || undefined}
                    alt={user.name}
                    sx={{
                      width: 26,
                      height: 26,
                      fontSize: '0.7rem',
                      bgcolor: stringToColor(user.name),
                    }}
                  >
                    {getInitials(user.name)}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                      <Typography variant="body2" noWrap sx={{ fontWeight: 600 }}>
                        {user.name}
                      </Typography>
                      {user.handle && (
                        <Typography variant="caption" color="text.secondary" noWrap>
                          @{user.handle}
                        </Typography>
                      )}
                    </Box>
                  }
                  secondary={user.role || undefined}
                  slotProps={{
                    secondary: { variant: 'caption', noWrap: true },
                  }}
                />
              </MenuItem>
            );
          })}
        </MenuList>
      </Paper>
    </Popper>
  );
};
