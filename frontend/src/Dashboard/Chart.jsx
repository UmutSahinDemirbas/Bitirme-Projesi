import React, { useState, useEffect } from 'react';

export default function OgrenciListesi() {
    const [ogrenciler, setOgrenciler] = useState([]);
    const [zoomLevel, setZoomLevel] = useState(100); // Başlangıçta %100 zoom
    const [editedStudent, setEditedStudent] = useState(null);

    useEffect(() => {
        fetchData(); // İlk veri çekme işlemi
    }, []); // Boş bağımlılık dizisi, sadece bileşen yüklendiğinde bir kez çalışmasını sağlar

    const fetchData = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/ogrenci', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const jsonData = await response.json();
            // Verileri büyük harfe çevir
            const ogrencilerUpper = jsonData.map(ogrenci => ({
                ...ogrenci,
                tc: typeof ogrenci.tc === 'string' ? ogrenci.tc.toUpperCase() : ogrenci.tc,
                isim: typeof ogrenci.isim === 'string' ? ogrenci.isim.toUpperCase() : ogrenci.isim,
                soyisim: typeof ogrenci.soyisim === 'string' ? ogrenci.soyisim.toUpperCase() : ogrenci.soyisim,
                kayitliOlduguKurum: typeof ogrenci.kayitliOlduguKurum === 'string' ? ogrenci.kayitliOlduguKurum.toUpperCase() : ogrenci.kayitliOlduguKurum,
                kayitliOlduguProgram: typeof ogrenci.kayitliOlduguProgram === 'string' ? ogrenci.kayitliOlduguProgram.toUpperCase() : ogrenci.kayitliOlduguProgram,
                kayitliOlduguSinif: typeof ogrenci.kayitliOlduguSinif === 'string' ? ogrenci.kayitliOlduguSinif.toUpperCase() : ogrenci.kayitliOlduguSinif,
                yuksekogretimeYerlestigiYil: typeof ogrenci.yuksekogretimeYerlestigiYil === 'string' ? ogrenci.yuksekogretimeYerlestigiYil.toUpperCase() : ogrenci.yuksekogretimeYerlestigiYil,
                notSistemiTuru: typeof ogrenci.notSistemiTuru === 'string' ? ogrenci.notSistemiTuru.toUpperCase() : ogrenci.notSistemiTuru,
                agnoDortluk: typeof ogrenci.agnoDortluk === 'string' ? ogrenci.agnoDortluk.toUpperCase() : ogrenci.agnoDortluk,
                agnoYuzluk: typeof ogrenci.agnoYuzluk === 'string' ? ogrenci.agnoYuzluk.toUpperCase() : ogrenci.agnoYuzluk,
                basvurduguProgram: typeof ogrenci.basvurduguProgram === 'string' ? ogrenci.basvurduguProgram.toUpperCase() : ogrenci.basvurduguProgram,
                basvurduguOgretimTuru: typeof ogrenci.basvurduguOgretimTuru === 'string' ? ogrenci.basvurduguOgretimTuru.toUpperCase() : ogrenci.basvurduguOgretimTuru,
                basvurduguSinif: typeof ogrenci.basvurduguSinif === 'string' ? ogrenci.basvurduguSinif.toUpperCase() : ogrenci.basvurduguSinif,
                yabanciDilYeterlilikId: typeof ogrenci.yabanciDilYeterlilikId === 'string' ? ogrenci.yabanciDilYeterlilikId.toUpperCase() : ogrenci.yabanciDilYeterlilikId,
                yerlestirmedeKullanilanPuan: typeof ogrenci.yerlestirmedeKullanilanPuan === 'number' ? parseFloat(ogrenci.yerlestirmedeKullanilanPuan).toFixed(2) : ogrenci.yerlestirmedeKullanilanPuan,
                // Diğer alanlar

            }));
            setOgrenciler(ogrencilerUpper);
        } catch (error) {
            console.error('Öğrenci verilerini çekerken bir hata oluştu:', error);
        }

    };

    const handleDeleteClick = async (ogrenciId) => {
        const isConfirmed = window.confirm("Bu öğrenciyi silmek istediğinizden emin misiniz?");
        if (isConfirmed) {
            try {
                const response = await fetch(`http://localhost:5000/api/ogrenci/${ogrenciId}`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (response.status === 200) {
                    const updatedStudents = ogrenciler.filter(ogrenci => ogrenci._id !== ogrenciId);
                    setOgrenciler(updatedStudents);
                } else {
                    const responseData = await response.json();
                    alert(responseData.error);
                }
            } catch (error) {
                console.error('Öğrenci silinirken bir hata oluştu:', error);
                alert('Öğrenci silinirken bir hata oluştu. Lütfen tekrar deneyin.');
            }
        }
    };

    const handleDeleteAllClick = async () => {
        const isConfirmed = window.confirm("Tüm Verileri silmek istediğinize emin misiniz?");
        if (isConfirmed) {
            try {
                await fetch(`http://localhost:5000/api/ogrenci`, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });
                setOgrenciler([]);
            } catch (error) {
                console.error('TÜm veriler silinirken bir hata oluştu:', error);
            }
        }
    };

    const handleEditClick = (ogrenciId) => {
        const studentToEdit = ogrenciler.find(ogrenci => ogrenci._id === ogrenciId);
        setEditedStudent(studentToEdit);
    };

    const handleSaveEdit = async (id) => {
        try {
            // TC kontrolü yap
            const isTcUnique = !ogrenciler.some(student => student.tc === editedStudent.tc && student._id !== id);
            if (!isTcUnique) {
                alert("Bu TC zaten kayıtlı. Lütfen farklı bir TC girin.");
                return;
            }

            const response = await fetch(`http://localhost:5000/api/ogrenci/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(editedStudent)
            });

            if (response.status === 200) {
                console.log('Öğrenci başarıyla güncellendi.');
                setEditedStudent(null); // Düzenleme tamamlandığında, editedStudent state'ini sıfırla
                fetchData(); // Verileri güncelle
            } else {
                const responseData = await response.json();
                alert(responseData.error);
            }

        } catch (error) {
            console.error('Öğrenci güncellenirken bir hata oluştu:', error);
            alert('Öğrenci güncellenirken bir hata oluştu. Lütfen tekrar deneyin.');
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


    const handleSortChange = async (e) => {
        const selectedSortOption = e.target.value;

        // Sıralama seçeneği seçilince verileri yeniden çek
        if (selectedSortOption === "") {
            await fetchData(); // Verileri yeniden çek
            return; // İşlemi sonlandır
        }

        let sortedOgrenciler = [...ogrenciler]; // Verileri kopyalayın

        // Sıralama seçeneğine göre sırala
        switch (selectedSortOption) {
            case "tc":
            case "isim":
            case "soyisim":
            case "kayitliOlduguKurum":
            case "kayitliOlduguProgram":
            case "notSistemiTuru":
            case "basvurduguProgram":
            case "basvurduguOgretimTuru":
                sortedOgrenciler.sort((a, b) => a[selectedSortOption].localeCompare(b[selectedSortOption]));
                break;
            case "puan":
            case "agnoDortluk":
            case "agnoYuzluk":
            case "yerlestirmedeKullanilanPuan":
                sortedOgrenciler.sort((a, b) => parseFloat(b[selectedSortOption]) - parseFloat(a[selectedSortOption]));
                break;
            case "kayitliOlduguSinif":
            case "yuksekogretimeYerlestigiYil":
            case "basvurduguSinif":
                sortedOgrenciler.sort((a, b) => parseInt(b[selectedSortOption]) - parseInt(a[selectedSortOption]));
                break;
            default:
                break;
        }

        setOgrenciler(sortedOgrenciler);
        console.log(sortedOgrenciler);
    };

    return (
        <div style={{ overflowX: 'auto', padding: '10px', margin: '10px' }}>
            <div style={{ marginBottom: '10px' }}>
                <button onClick={handleRefreshClick} style={{ ...buttonStyle, backgroundColor: '#2196f3' }}>Verileri Güncelle</button>
                <button onClick={handleDeleteAllClick} style={{ ...buttonStyle, backgroundColor: 'red' }}>Tüm Verileri Sil</button>
                <button onClick={handleZoomInClick} style={{ ...buttonStyle, backgroundColor: '#ff9800', marginLeft: '16px', marginRight: '5px', }}>+</button>
                <button onClick={handleZoomOutClick} style={{ ...buttonStyle, backgroundColor: '#607d8b' }}>-</button>
                <select value={zoomLevel} onChange={(e) => setZoomLevel(parseInt(e.target.value))} style={selectStyle}>

                    {[...Array(9)].map((_, index) => (
                        <option key={index} value={(index + 1) * 25}>{(index + 1) * 25}%</option>
                    ))}
                </select>
                <select onChange={handleSortChange} style={sortStyle}>
                    <option value="">Sıralama Seçeneği</option>
                    <option value="tc">TC ye Göre</option>
                    <option value="isim">İsme Göre</option>
                    <option value="puan">Puana Göre</option>
                    <option value="kayitliOlduguKurum">Kuruma Göre</option>
                    <option value="kayitliOlduguProgram">Programa Göre</option>
                    <option value="kayitliOlduguSinif">Sınıfa Göre</option>
                    <option value="yuksekogretimeYerlestigiYil">Yıla Göre</option>
                    <option value="agnoDortluk">AGNO 4 e Göre</option>
                    <option value="agnoYuzluk">AGNO 100 e Göre</option>
                    <option value="basvurduguProgram">Başvuru Programa Göre</option>
                    <option value="basvurduguOgretimTuru">Başvuru Öğretim Türüne Göre</option>
                    <option value="basvurduguSinif">Başvuru Sınıfa Göre</option>
                    {/* Diğer sıralama kriterleri buraya eklenebilir */}
                </select>

            </div>
            <h2 style={headerStyle}>Öğrencİ Listesİ</h2>
            <div style={{ overflowX: 'auto', margin: '0 -5px' }}>
                <table style={{ ...tableStyle, zoom: `${zoomLevel}%` }}>
                    {/* Tablo başlıkları */}
                    <thead>
                        <tr>
                            <th style={tableHeaderStyle}>TC</th>
                            <th style={tableHeaderStyle}>İsİm</th>
                            <th style={tableHeaderStyle}>Soyİsİm</th>
                            <th style={tableHeaderStyle}>Kurum</th>
                            <th style={tableHeaderStyle}>Program</th>
                            <th style={tableHeaderStyle}>Sınıf</th>
                            <th style={tableHeaderStyle}>Yıl</th>
                            <th style={tableHeaderStyle}>Puan</th>
                            <th style={tableHeaderStyle}>Puan Türü</th>
                            <th style={tableHeaderStyle}>Not Türü</th>
                            <th style={tableHeaderStyle}>AGNO 4</th>
                            <th style={tableHeaderStyle}>AGNO 100</th>
                            <th style={tableHeaderStyle}>Başv. Program</th>
                            <th style={tableHeaderStyle}>Öğretim Türü</th>
                            <th style={tableHeaderStyle}>Başv. Sınıf</th>
                            <th style={{ ...tableHeaderStyle, width: '100px' }}>İşlemler</th>

                        </tr>
                    </thead>
                    {/* Tablo içeriği */}
                    <tbody>
                        {ogrenciler.map((ogrenci, index) => (
                            <tr key={index} style={index % 2 === 0 ? evenRowStyle : {}}>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="tc" value={editedStudent.tc} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.tc
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="isim" value={editedStudent.isim} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.isim
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="soyisim" value={editedStudent.soyisim} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.soyisim
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="kayitliOlduguKurum" value={editedStudent.kayitliOlduguKurum} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.kayitliOlduguKurum
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="kayitliOlduguProgram" value={editedStudent.kayitliOlduguProgram} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.kayitliOlduguProgram
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="kayitliOlduguSinif" value={editedStudent.kayitliOlduguSinif} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.kayitliOlduguSinif
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="yuksekogretimeYerlestigiYil" value={editedStudent.yuksekogretimeYerlestigiYil} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.yuksekogretimeYerlestigiYil
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="yerlestirmedeKullanilanPuan" value={editedStudent.yerlestirmedeKullanilanPuan} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.yerlestirmedeKullanilanPuan
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="puanTuru" value={editedStudent.puanTuru} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.puanTuru
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="notSistemiTuru" value={editedStudent.notSistemiTuru} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.notSistemiTuru
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="agnoDortluk" value={editedStudent.agnoDortluk} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.agnoDortluk
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="agnoYuzluk" value={editedStudent.agnoYuzluk} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.agnoYuzluk
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="basvurduguProgram" value={editedStudent.basvurduguProgram} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.basvurduguProgram
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="basvurduguOgretimTuru" value={editedStudent.basvurduguOgretimTuru} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.basvurduguOgretimTuru
                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ?
                                        <input type="text" name="basvurduguSinif" value={editedStudent.basvurduguSinif} onChange={handleInputChange} style={inputStyle} />
                                        :
                                        ogrenci.basvurduguSinif

                                    }
                                </td>
                                <td style={tableCellStyle}>
                                    {editedStudent && editedStudent._id === ogrenci._id ? (
                                        <>
                                            <button onClick={() => handleSaveEdit(ogrenci._id)} className="edit-button" style={saveButtonStyle}>Kaydet</button>
                                            <button onClick={handleCancelEdit} className="edit-button" style={cancelButtonStyle}>İptal</button>
                                        </>
                                    ) : (
                                        <div>
                                            <button onClick={() => handleEditClick(ogrenci._id)} className="edit-button" style={editButtonStyle}>Düzenle</button>
                                            <button onClick={() => handleDeleteClick(ogrenci._id)} style={deleteButtonStyle}>Sil</button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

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
    width: '100%',
};

const tableHeaderStyle = {
    border: '1px solid #dddddd',
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: '10px',
    backgroundColor: 'lightgrey',
};

const tableCellStyle = {
    border: '1px solid #dddddd',
    textAlign: 'center',
    fontSize: '7px',
};

const evenRowStyle = {
    backgroundColor: 'rgba(107, 194, 204, 0.1)' // Çift satırlar için tatlı ve saydam renk (Mavi ile yeşil arasında)
};

const buttonCommonStyle = {
    fontSize: '9px',
    borderRadius: '4px',
    color: 'white',
    border: '2px solid',
    padding: '3px 6px',
    margin: '1px',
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
    width: '85%',
    maxWidth: '200px',
    minWidth: '30px',
    height: '85%',
    maxHeight: '30px',
    fontSize: '8px',
};

const sortStyle = {
    padding: '4px',
    borderRadius: '5px',
    width: 'auto',
    maxWidth: '170px',
    fontSize: '14px',
    marginLeft: '828px',
};
