import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'

export default function CartSummary({ totalPrice }) {

  const { t } = useTranslation();

  return (
    <Paper sx={{p:2,mb:3}}>
      <Typography variant='h6' sx={{mb:2}}>
        {t("cart.summary")}
      </Typography>

      <Divider />

      <Box sx={{display:'flex',justifyContent:'space-between',mt:2}}>
        <Typography>
          {t("cart.totalPrice")}: ${totalPrice}
        </Typography>
      </Box>

      <Button 
        variant='contained' 
        color='primary' 
        component={Link}
        to='/checkout'
        sx={{mt:2, width:'100%'}}
      >
        {t("cart.checkout")}
      </Button>
    </Paper>
  )
}