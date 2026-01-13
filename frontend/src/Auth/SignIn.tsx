import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axios from 'axios';

function Telif(props: any) {
  return (
    <Typography variant="body2" color="text.secondary" align="center" {...props}>
      {'Telif Hakkı ©  '}
      <Link color="inherit" href="https://www.kocaeli.edu.tr/">
        Websitemiz
      </Link>{''}
      {'.'}
    </Typography>
  );
}

const varsayilanTema = createTheme();

export default function GirisYap() {
  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const sicilNo = formData.get('sicilNo') as string;
    const sifre = formData.get('sifre') as string;

    try {
      // MongoDB ile kullanıcı girişini kontrol et
      const response = await axios.post('http://localhost:5000/api/uyelikBilgileri/giris', { sicilNo, sifre });
      console.log(response.data.message); // Giriş başarılı mesajı

      alert('Başarılı Bir Şekilde Giriş Yaptınız'); // Başarılı giriş durumunda alert kutusu göster
      window.location.href = '/dashboard'; // Yönlendirme
    } catch (error) {
      console.error('Giriş hatası:', error.response.data.message);
      alert('Sicil Numarası veya Şifre Hatalı! '); // Hatalı giriş durumunda alert kutusu göster
      // Giriş hatası durumunda kullanıcıya bir hata mesajı gösterilebilir
    }
  };

  return (
    <ThemeProvider theme={varsayilanTema}>
      <Container component="main" maxWidth="xs">
        <CssBaseline />
        <Box
          sx={{
            marginTop: 8,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: 'rgba(8,163,79,255)' }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Giriş Yap
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="sicilNo"
              label="Sicil Numarası"
              name="sicilNo"
              autoComplete="sicilNo"
              autoFocus
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="sifre"
              label="Şifre"
              type="password"
              id="sifre"
              autoComplete="current-password"
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, bgcolor: '#2f4f4f' }}
            >
              Giriş Yap
            </Button>
            <Grid container justifyContent="center">
              <Grid item>
                <Link href="/register" variant="body2" style={{ fontSize: '1.1rem', textDecoration: 'underline' }}>
                  Henüz Hesabınız Yok Mu? Kayıt Olun
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Box>
        <Telif sx={{ mt: 20, mb: 4 }} />
      </Container>
    </ThemeProvider>
  );
}