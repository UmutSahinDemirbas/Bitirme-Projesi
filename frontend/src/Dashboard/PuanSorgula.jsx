import React, { useState, useEffect } from 'react';

export default function PuanSorgula() {
    const [bolumler, setBolumler] = useState([]);
    const [selectedBolum, setSelectedBolum] = useState('');
    const [selectedYear, setSelectedYear] = useState('');
    const [tabanPuan, setTabanPuan] = useState(null);
    const [puanInput, setPuanInput] = useState('');
    const [kontenjanInput, setKontenjanInput] = useState('');
  
    useEffect(() => {
      fetchData();
    }, []);
  
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:5000/api/bolum', {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        const jsonData = await response.json();
        setBolumler(jsonData);
      } catch (error) {
        console.error('Bölüm verilerini çekerken bir hata oluştu:', error);
      }
    };
  
    const handlePuanSorgula = async (e) => {
      e.preventDefault();
      if (!selectedBolum || !selectedYear) {
        alert('Lütfen geçerli bir bölüm ve yıl seçin.');
        return;
      }
  
      try {
        const response = await fetch(`http://localhost:5000/api/tabanPuan/${selectedBolum}/${selectedYear}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          }
        });
  
        if (response.status === 200) {
          const jsonData = await response.json();
          setTabanPuan(jsonData);
        } else {
          const responseData = await response.json();
          alert(responseData.message);
        }
      } catch (error) {
        console.error('Taban puanı sorgulanırken bir hata oluştu:', error);
        alert('Taban puanı sorgulanırken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    };
  
    const handlePuanGuncelle = async (e) => {
      e.preventDefault();
      if (!selectedBolum || !selectedYear || !puanInput || !kontenjanInput) {
        alert('Lütfen geçerli bir bölüm, yıl, puan ve kontenjan girin.');
        return;
      }
  
      try {
        // Bölüm ID'si yerine bölüm ismini kullanarak güncelleme veya yeni kayıt yapılıyor
        const response = await fetch(`http://localhost:5000/api/tabanPuan/${selectedBolum}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            bolum: selectedBolum,
            yil: selectedYear,
            bolumTabanPuani: puanInput,
            kontenjan: kontenjanInput
          })
        });
  
        if (response.status === 200) {
          alert('Taban puan ve kontenjan başarıyla güncellendi.');
          setTabanPuan({ bolumTabanPuani: puanInput, kontenjan: kontenjanInput });
        } else if (response.status === 404) {
          // Veri yoksa, yeni kayıt oluştur
          const newResponse = await fetch('http://localhost:5000/api/tabanPuan', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              bolum: selectedBolum,
              yil: selectedYear,
              bolumTabanPuani: puanInput,
              kontenjan: kontenjanInput
            })
          });
  
          if (newResponse.status === 201) {
            alert('Taban puan ve kontenjan başarıyla kaydedildi.');
            setTabanPuan({ bolumTabanPuani: puanInput, kontenjan: kontenjanInput });
          } else {
            const newResponseData = await newResponse.json();
            alert(newResponseData.error);
          }
        } else {
          const responseData = await response.json();
          alert(responseData.error);
        }
      } catch (error) {
        console.error('Taban puanı güncellenirken bir hata oluştu:', error);
        alert('Taban puanı güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    };
  

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Taban Puan Sorgula </h2>
      <form onSubmit={handlePuanSorgula} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <label>
          Bölüm:
          <select value={selectedBolum} onChange={(e) => setSelectedBolum(e.target.value)} style={{ marginLeft: '10px', marginRight: '10px' }}>
            <option value="">Bir bölüm seçin</option>
            {bolumler.map(bolum => (
              <option key={bolum._id} value={bolum._id}>{bolum.isim}</option>
            ))}
          </select>
        </label>
        <label>
          Yıl:
          <input type="number" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} style={{ marginLeft: '10px', marginRight: '10px' }} />
        </label>
        <button type="submit" style={{ marginTop: '10px', padding: '8px 20px', fontSize: '16px', backgroundColor: '#2196f3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Puan Sorgula</button>
      </form>
      {tabanPuan && (
        <div style={{ marginTop: '20px', textAlign: 'center' }}>
         <h3>{bolumler.find(bolum => bolum._id === selectedBolum)?.isim} - {selectedYear} Taban Puanı:</h3>
          <p>Taban Puan: {tabanPuan.bolumTabanPuani}</p>
          <p>Kontenjan: {tabanPuan.kontenjan}</p>
        </div>
      )}

      <h2 style={{ textAlign: 'center', marginTop: '40px' }}>Taban Puan ve Kontenjan Güncelle</h2>
      <form onSubmit={handlePuanGuncelle} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <label>
          Bölüm:
          <select value={selectedBolum} onChange={(e) => setSelectedBolum(e.target.value)} style={{ marginLeft: '10px', marginRight: '10px' }}>
<option value="">Bir bölüm seçin</option>
{bolumler.map(bolum => (
<option key={bolum._id} value={bolum._id}>{bolum.isim}</option>
))}
</select>
</label>
<label>
Yıl:
<input type="number" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} style={{ marginLeft: '10px', marginRight: '10px' }} />
</label>
<label>
Puan:
<input type="number" value={puanInput} onChange={(e) => setPuanInput(e.target.value)} style={{ marginLeft: '10px', marginRight: '10px' }} />
</label>
<label>
Kontenjan:
<input type="number" value={kontenjanInput} onChange={(e) => setKontenjanInput(e.target.value)} style={{ marginLeft: '10px', marginRight: '10px' }} />
</label>
<button type="submit" style={{ marginTop: '10px', padding: '8px 20px', fontSize: '16px', backgroundColor: '#4CAF50', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Puan ve Kontenjanı Güncelle</button>
</form>
</div>
);
}
