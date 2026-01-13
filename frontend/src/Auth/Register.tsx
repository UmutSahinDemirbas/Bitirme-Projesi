import React, { useState } from 'react';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import TextField from '@mui/material/TextField';
import Link from '@mui/material/Link';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import Select from '@mui/material/Select';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';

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

const defaultTheme = createTheme();

export default function KayitOl() {
  const [formData, setFormData] = useState({
    isim: '',
    soyisim: '',
    sicilNo: '',
    //bolumId: '',
    unvan: '',
    sifre: '',
    sifreTekrar: ''
  });
  const [kayitBasarili, setKayitBasarili] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      // Şifrelerin eşleşip eşleşmediğini kontrol et
      if (formData.sifre !== formData.sifreTekrar) {
        alert('Şifreler eşleşmiyor. Lütfen tekrar deneyin.');
        return;
      }

      // Kayıt işlemi yapılırken mevcut form verilerini kullan
      const response = await fetch('http://localhost:5000/api/uyelikBilgileri/kayitOl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        console.log('Kullanıcı başarıyla kaydedildi');
        setKayitBasarili(true);
        window.location.href = '/signin';

      } else {
        console.error('Kullanıcı kaydetme hatası:', response.statusText);
      }
    } catch (error) {
      console.error('Kullanıcı kaydetme hatası:', error);
    }
  };


  return (
    <ThemeProvider theme={defaultTheme}>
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
            <PersonAddIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Kayıt Ol
          </Typography>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <TextField
                  autoComplete="fname"
                  name="isim"
                  value={formData.isim}
                  onChange={handleChange}
                  required
                  fullWidth
                  id="isim"
                  label="İsim"
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  autoComplete="lname"
                  name="soyisim"
                  value={formData.soyisim}
                  onChange={handleChange}
                  required
                  fullWidth
                  id="soyisim"
                  label="Soyisim"
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="sicilNo"
                  label="Sicil Numarası"
                  name="sicilNo"
                  value={formData.sicilNo}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  required
                  fullWidth
                  id="unvan"
                  label="Ünvan"
                  name="unvan"
                  value={formData.unvan}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="sifre"
                  label="Şifre"
                  type="password"
                  id="sifre"
                  autoComplete="new-password"
                  value={formData.sifre}
                  onChange={handleChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  margin="normal"
                  required
                  fullWidth
                  name="sifreTekrar"
                  label="Şifre Tekrar"
                  type="password"
                  id="sifreTekrar"
                  autoComplete="new-password"
                  value={formData.sifreTekrar}
                  onChange={handleChange}
                />
              </Grid>
            </Grid>

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2, bgcolor: '#2f4f4f' }}
            >
              Kayıt Ol
            </Button>
            <Grid container justifyContent="center">
              <Grid item>
                <Link href="/signin" variant="body2" style={{ fontSize: '1.1rem', textDecoration: 'underline' }}>
                  Zaten hesabınız var mı? Giriş Yapın
                </Link>
              </Grid>
            </Grid>
          </Box>
          {kayitBasarili && (
            <Typography component="p" variant="body1" color="primary" align="center">
              Kayıt başarıyla tamamlandı. Giriş yapabilirsiniz.
            </Typography>
          )}
        </Box>
        <Telif sx={{ mt: 20, mb: 4 }} />
      </Container>
    </ThemeProvider>
  );
}
