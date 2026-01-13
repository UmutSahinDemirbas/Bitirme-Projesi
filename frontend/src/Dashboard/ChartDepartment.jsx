import React, { useState, useEffect } from 'react';

export default function BolumListesi() {
  const [bolumler, setBolumler] = useState([]);
  const [zoomLevel, setZoomLevel] = useState(100); // Başlangıçta %100 zoom
  const [editedStudent, setEditedStudent] = useState(null);
  const [newBolumName, setNewBolumName] = useState("");

  useEffect(() => {
    fetchData(); // İlk veri çekme işlemi
  }, []); // Boş bağımlılık dizisi, sadece bileşen yüklendiğinde bir kez çalışmasını sağlar

  const fetchData = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/bolum', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      const jsonData = await response.json();
      // Verileri büyük harfe çevir
      const bolumlerUpper = jsonData.map(bolum => ({
        ...bolum,
        isim: typeof bolum.isim === 'string' ? bolum.isim.toUpperCase() : bolum.isim,
        // Diğer alanlar
      }));
      setBolumler(bolumlerUpper);
    } catch (error) {
      console.error('Bölüm verilerini çekerken bir hata oluştu:', error);
    }
  };

  const handleAddBolum = async (e) => {
    e.preventDefault();
    // Yeni bölüm adının boş olup olmadığını kontrol et
    if (!newBolumName.trim()) {
      alert('Bölüm adı boş olamaz.');
      return;
    }
    // Aynı isimde bölüm olup olmadığını kontrol et
    if (bolumler.some(bolum => bolum.isim.toUpperCase() === newBolumName.trim().toUpperCase())) {
      alert('Aynı isimde bir bölüm zaten mevcut.');
      return;
    }
    try {
      const response = await fetch('http://localhost:5000/api/bolum', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ isim: newBolumName })
      });
  
      if (response.status === 201) {
        const newBolum = await response.json();
        setBolumler([...bolumler, newBolum]);
        setNewBolumName("");
      } else {
        const responseData = await response.json();
        alert(responseData.error);
      }
    } catch (error) {
      console.error('Bölüm eklenirken bir hata oluştu:', error);
      alert('Bölüm eklenirken bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };
  
  const handleDeleteClick = async (bolumId) => {
    const isConfirmed = window.confirm("Bu Bölümü silmek istediğinizden emin misiniz?");
    if (isConfirmed) {
      try {
        const response = await fetch(`http://localhost:5000/api/bolum/${bolumId}`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          }
        });

        if (response.status === 200) {
          const updatedStudents = bolumler.filter(bolum => bolum._id !== bolumId);
          setBolumler(updatedStudents);
        } else {
          const responseData = await response.json();
          alert(responseData.error);
        }
      } catch (error) {
        console.error('Bölüm silinirken bir hata oluştu:', error);
        alert('Bölüm silinirken bir hata oluştu. Lütfen tekrar deneyin.');
      }
    }
  };

  const handleDeleteAllClick = async () => {
    const isConfirmed = window.confirm("Tüm Verileri silmek istediğinize emin misiniz?");
    if (isConfirmed) {
      try {
        await fetch(`http://localhost:5000/api/bolum`, {
          method: 'DELETE',
          headers: {
            'Content-Type': 'application/json'
          }
        });
        setBolumler([]);
      } catch (error) {
        console.error('Tüm veriler silinirken bir hata oluştu:', error);
      }
    }
  };

  const handleEditClick = (bolumId) => {
    const studentToEdit = bolumler.find(bolum => bolum._id === bolumId);
    setEditedStudent(studentToEdit);
  };

  const handleSaveEdit = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/api/bolum/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editedStudent)
      });

      if (response.status === 200) {
        console.log('Bölüm başarıyla güncellendi.');
        setEditedStudent(null); // Düzenleme tamamlandığında, editedStudent state'ini sıfırla
        fetchData(); // Verileri güncelle
      } else {
        const responseData = await response.json();
        alert(responseData.error);
      }
    } catch (error) {
      console.error('Bölüm güncellenirken bir hata oluştu:', error);
      alert('Bölüm güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
    }
  };

  const handleCancelEdit = () => {
    setEditedStudent(null);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedStudent(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleRefreshClick = () => {
    fetchData();
  };

  const handleZoomInClick = () => {
    if (zoomLevel < 225) {
      setZoomLevel(zoomLevel + 25);
    }
  };

  const handleZoomOutClick = () => {
    if (zoomLevel > 25) {
      setZoomLevel(zoomLevel - 25);
    }
  };

  return (
    <div style={{ overflowX: 'auto', padding: '10px', margin: '10px' }}>
      <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        <button onClick={handleRefreshClick} style={{ ...buttonStyle, backgroundColor: '#2196f3' }}>Verileri Güncelle</button>
        <button onClick={handleDeleteAllClick} style={{ ...buttonStyle, backgroundColor: 'red' }}>Tüm Verileri Sil</button>
        <button onClick={handleZoomInClick} style={{ ...buttonStyle, backgroundColor: '#ff9800', marginRight: '5px',marginLeft: '16px', }}>+</button>
        <button onClick={handleZoomOutClick} style={{ ...buttonStyle, backgroundColor: '#607d8b', marginRight: '5px' }}>-</button>
        <select value={zoomLevel} onChange={(e) => setZoomLevel(parseInt(e.target.value))} style={selectStyle}>
          {[...Array(9)].map((_, index) => (
            <option key={index} value={(index + 1) * 25}>{(index + 1) * 25}%</option>
          ))}
        </select>
        <form onSubmit={handleAddBolum} style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center' }}>
          <input
            type="text"
            placeholder="Yeni Bölüm Adı"
            value={newBolumName}
            onChange={(e) => setNewBolumName(e.target.value)}
            style={{
              width: '130px',
              height: '24px',
              fontSize: '13px',
              marginRight: '5px',
              padding: '5px',
            }}
          />
          <button type="submit" style={{ ...buttonStyle, backgroundColor: '#4CAF50', marginRight: '30px' }}>Ekle</button>
        </form>
      </div>
      <h2 style={headerStyle}>Bölüm Lİstesİ</h2>
      <div style={{ overflowX: 'auto', margin: '0 -5px' }}>
        <table style={{ ...tableStyle, zoom: `${zoomLevel}%` }}>
          {/* Tablo başlıkları */}
          <thead>
            <tr>
              <th style={tableHeaderStyle}>BÖLÜM İSMİ</th>
              <th style={tableHeaderStyle}>İŞLEMLER</th>
            </tr>
          </thead>
          {/* Tablo içeriği */}
          <tbody>
            {bolumler.map((bolum, index) => (
              <tr key={index} style={index % 2 === 0 ? evenRowStyle : {}}>
                <td style={tableCellStyle}>
                  {editedStudent && editedStudent._id === bolum._id ?
                    <input type="text" name="isim" value={editedStudent.isim} onChange={handleInputChange} style={inputStyle} />
                    :
                    bolum.isim
                  }
                </td>
                <td style={tableCellStyle}>
                  {editedStudent && editedStudent._id === bolum._id ? (
                    <>
                      <button onClick={() => handleSaveEdit(bolum._id)} className="edit-button" style={saveButtonStyle}>Kaydet</button>
                      <button onClick={handleCancelEdit} className="edit-button" style={cancelButtonStyle}>İptal</button>
                    </>
                  ) : (
                    <div>
                      <button onClick={() => handleEditClick(bolum._id)} className="edit-button" style={editButtonStyle}>Düzenle</button>
                      <button onClick={() => handleDeleteClick(bolum._id)} style={deleteButtonStyle}>Sil</button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
            {/* Yeni bölüm ekleme formu */}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Stil tanımları burada devam ediyor...

const buttonStyle = {
  padding: '5px 10px',
  fontSize: '14px',
  backgroundColor: 'blue',
  color: 'white',
  border: 'none',
  borderRadius: '3px',
  cursor: 'pointer',
  marginRight: '5px',
};

const headerStyle = {
  textAlign: 'center',
  textTransform: 'uppercase',
  fontSize: '20px',
  fontFamily: 'cursive',
};

const tableStyle = {
  borderCollapse: 'collapse',
  width: '75%',
  margin: '0 auto', // Tabloyu ortalamak için margin özelliğini kullanıyoruz
};

const tableHeaderStyle = {
  border: '1px solid #dddddd',
  textTransform: 'uppercase',
  textAlign: 'center',
  fontSize: '12px',
  backgroundColor: 'lightgrey',
};

const tableCellStyle = {
  border: '1px solid #dddddd',
  textAlign: 'center',
  fontSize: '11px',
};

const evenRowStyle = {
  backgroundColor: 'rgba(107, 194, 204, 0.1)' // Çift satırlar için tatlı ve saydam renk (Mavi ile yeşil arasında)
};

const buttonCommonStyle = {
  fontSize: '11px',
  borderRadius: '4px',
  color: 'white',
  border: '2px solid',
  padding: '3px 6px',
};

const editButtonStyle = {
  ...buttonCommonStyle,
  backgroundColor: '#2196f3', // Canlı mavi tonu 
};

const deleteButtonStyle = {
  ...buttonCommonStyle,
  backgroundColor: 'red', // Canlı turuncu tonu
};

const saveButtonStyle = {
  ...buttonCommonStyle,
  backgroundColor: '#4CAF50', // Canlı yeşil tonu
};

const cancelButtonStyle = {
  ...buttonCommonStyle,
  backgroundColor: '#607d8b', // Gri tonu
};

const selectStyle = {
  padding: '4px',
  borderRadius: '5px',
  fontSize: '14px',
};
const inputStyle = {
  width: '80%',
  height: '85%',
  fontSize: '11px',
};
