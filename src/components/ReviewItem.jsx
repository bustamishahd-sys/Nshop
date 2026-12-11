import { Box, Paper, Rating, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export default function ReviewItem({ review }) {
  const { i18n } = useTranslation();

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box>
        <Typography>
          {review.userName}
        </Typography>

        <Typography>
          {new Date(review.createdAt).toLocaleDateString(i18n.language)}
        </Typography>
      </Box>

      <Rating value={review.rating} readOnly />

      <Typography>
        {review.comment}
      </Typography>
    </Paper>
  );
}