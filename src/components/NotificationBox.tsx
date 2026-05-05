import { Snackbar, Alert } from '@mui/material';
import type { Notification } from '../types/misc';

type Props = {
  onClose: () => void;
  notification: Notification | null;
};

const NotificationBox = ({ onClose, notification }: Props) => {
  if (!notification) return null;

  return (
    <Snackbar open={!!notification} autoHideDuration={4000} onClose={onClose}>
      <Alert severity={notification.severity} variant='filled'>
        {notification.message}
      </Alert>
    </Snackbar>
  );
};

export default NotificationBox;
