import Paper from '@mui/material/Paper'
import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import UseUpdateCartItem from '../../hooks/useUpdateCartItem';
import IconButton from '@mui/material/IconButton'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import useRemoveItem from '../../hooks/useRemoveItem';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';

export default function CartItem({ item }) {

  const { t } = useTranslation();

  const { mutate: updateCartItem, isPending } = UseUpdateCartItem();
  const { mutate: removeItem, isPending: isRemovePending } = useRemoveItem();

  const handleIncrease = () => {
    updateCartItem({
      productId: item.productId,
      count: item.count + 1
    });
  }

  const handleDecrease = () => {
    updateCartItem({
      productId: item.productId,
      count: item.count - 1
    });
  }

  const handleRemove = () => {
    removeItem(item.productId, {
      onSuccess: () => {
        toast.success(t("cart.removeSuccess"));
      }
    });
  }

  return (
    <Paper sx={{p:2,mb:3,display:'flex',justifyContent:'space-between'}}>
      <Box>
        <Typography>{item.productName}</Typography>

        <Typography>
          ${item.price} {t("cart.each")}
        </Typography>
      </Box>

      <Box sx={{display:'flex',alignItems:'center',gap:1}}>
        <IconButton
          onClick={handleDecrease}
          disabled={isPending || item.count == 1}
        >
          <RemoveIcon fontSize="small" />
        </IconButton>

        <Typography>{item.count}</Typography>

        <IconButton
          onClick={handleIncrease}
          disabled={isPending}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{display:'flex',alignItems:'center',gap:1}}>
        <Typography>
          {t("cart.total")}: ${item.totalPrice}
        </Typography>
      </Box>

      <IconButton
        onClick={handleRemove}
        disabled={isRemovePending}
      >
        <DeleteIcon fontSize="small" />
      </IconButton>
    </Paper>
  )
}