import React from 'react';
import PersonIcon from '@mui/icons-material/Person';
import BookIcon from '@mui/icons-material/Book';
import AssessmentIcon from '@mui/icons-material/Assessment';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import * as XLSX from 'xlsx';

const InputButton = styled(Button)({
  display: 'none',
});

function handleFileItemClick(item, setShowChart) {
  if (item === 'Dosya Yükle') {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xls, .xlsx';
    input.style.display = 'none';
    document.body.appendChild(input);
    input.click();
    input.onchange = async (event) => {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const fileData = reader.result;
        // Dönüştürülen dosyayı JSON formatına çevirme işlemi
        const jsonData = convertExcelToJson(fileData);
        // Her bir öğeyi ayrı ayrı MongoDB'ye gönderme işlemi
        jsonData.forEach(row => {
          sendRowsToMongoDB(row);
        });
      };
      reader.readAsBinaryString(file);
      document.body.removeChild(input);
    }
  } else {
    alert('Lütfen bir .xls veya .xlsx dosyası seçiniz.');
  }
}

function convertExcelToJson(fileData) {
  const workbook = XLSX.read(fileData, { type: 'binary' });
  const jsonData = [];
  workbook.SheetNames.forEach(sheetName => {
    const sheet = workbook.Sheets[sheetName];
    const rows = XLSX.utils.sheet_to_json(sheet);
    jsonData.push(...rows);
  });
  return jsonData;
}

async function sendRowsToMongoDB(rows) {
  try {
    const response = await fetch('http://localhost:5000/api/ogrenci', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(rows)
    });
    const data = await response.json();
    console.log('Veri MongoDB\'ye başarıyla gönderildi:', data);

    // Dönüştürülen JSON verilerini konsola yazdır
    // console.log('Dönüştürülen JSON verileri:', rows);
  } catch (error) {
    console.error('Veriyi MongoDB\'ye gönderirken bir hata oluştu:', error);
  }
}

export default function FileInputButton() {
  const [fileUrl, setFileUrl] = React.useState(null);

  const handleFileChange = (evt) => {
    const reader = new FileReader();
    reader.onload = () => {
      const url = reader.result;
      setFileUrl(url);
    };
    reader.readAsDataURL(evt.target.files[0]);
  };

  return (
    <div>
      <InputButton component="label" htmlFor="file-upload">
        <Button variant="contained" component="span">
          Dosya Seç:
        </Button>
        <input
          id="file-upload"
          type="file"
          style={{ display: 'none' }}
          onChange={handleFileChange}
        />
      </InputButton>
      {fileUrl && (
        <img
          src={fileUrl}
          alt="Yüklenen dosya"
          style={{ width: '150px', height: '100px', objectFit: 'contain', objectPosition: 'center' }}
        />
      )}
    </div>
  );
}

export const mainListItems = ({ setShowChart }) => (
  <React.Fragment>
    <ListItemButton onClick={() => { setShowChart(1); handleFileItemClick('Dosya Yükle'); }}>
      <ListItemIcon>
        <DashboardIcon />
      </ListItemIcon>
      <ListItemText primary="Liste Ekle" />
    </ListItemButton>
    <ListItemButton onClick={() => setShowChart(2)}>
      <ListItemIcon>
        <PersonIcon />
      </ListItemIcon>
      <ListItemText primary="Başvurular" />
    </ListItemButton>
    <ListItemButton onClick={() => setShowChart(3)}>
  <ListItemIcon>
    <BookIcon />
  </ListItemIcon>
  <ListItemText primary="Bölüm" />
</ListItemButton>
<ListItemButton onClick={() => setShowChart(4)}>
  <ListItemIcon>
    <AssessmentIcon />
  </ListItemIcon>
  <ListItemText primary="Değerlendirme" />
</ListItemButton>
<ListItemButton onClick={() => setShowChart(5)}>
  <ListItemIcon>
    <AssessmentIcon />
  </ListItemIcon>
  <ListItemText primary="Puan Sorgulama" />
</ListItemButton>
<ListItemButton onClick={() => setShowChart(6)}>
  <ListItemIcon>
    <AssessmentIcon />
  </ListItemIcon>
  <ListItemText primary="Not Dönüşümü" />
</ListItemButton>
  </React.Fragment>
);


export const secondaryListItems = (
  <React.Fragment>
   
  </React.Fragment>
);
