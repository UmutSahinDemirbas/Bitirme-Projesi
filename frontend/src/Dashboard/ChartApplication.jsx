import React, { useState, useEffect } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

export default function OgrenciListesi() {
    const [ogrenciler, setOgrenciler] = useState([]);
    const [zoomLevel, setZoomLevel] = useState(100);
    const [selectedStudentDetails, setSelectedStudentDetails] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedComment, setSelectedComment] = useState({});
    const [newComment, setNewComment] = useState({});
    const [isAddingNewComment, setIsAddingNewComment] = useState();
    const [selectedDepartment, setSelectedDepartment] = useState("");
    const [selectedClass, setSelectedClass] = useState("");
    const [departments, setDepartments] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [selectedStudentDocuments, setSelectedStudentDocuments] = useState({});
    const [prevStudents, setPrevStudents] = useState([]);
    const [selectedGecisTuru, setSelectedGecisTuru] = useState("");
    const [foreignLanguageScores, setForeignLanguageScores] = useState({});

    const classes = ["1", "2", "3", "4"];
    useEffect(() => {
        fetchData();
        fetchDepartments();
        fetchSelectedStudents(); // fetchSelectedStudents burada çağrıldı
    }, []);

    useEffect(() => {
        fetchSelectedStudents();
    }, [ogrenciler]);

    const fetchSelectedStudents = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/degerlendirme', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const jsonData = await response.json();

            // Öğrenci TC numarasına göre değerlendirme verilerini öğrenci bilgileriyle eşleştir
            const studentsWithEvaluation = ogrenciler.map(ogrenci => {
                const degerlendirme = jsonData.find(data => data.tc === ogrenci.tc);
                return {
                    ...ogrenci,
                    yorum: degerlendirme ? degerlendirme.yorumlar : "",
                    onayRed: degerlendirme ? degerlendirme.onayRed : "",
                    yabanciDilPuani: degerlendirme ? degerlendirme.yabanciDilPuani : ""
                };
            });
            setFilteredStudents(studentsWithEvaluation);
        } catch (error) {
            console.error('Değerlendirme verilerini çekerken bir hata oluştu:', error);
        }
    };

    const fetchData = async () => {
        try {
            // Öğrenci verilerini çek
            const ogrenciResponse = await fetch('http://localhost:5000/api/ogrenci', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const ogrenciJsonData = await ogrenciResponse.json();
            const ogrencilerUpper = ogrenciJsonData.map(ogrenci => {
                const upperCaseStudent = { ...ogrenci };
                for (const [key, value] of Object.entries(ogrenci)) {
                    upperCaseStudent[key] = typeof value === 'string' ? value.toUpperCase() : value;
                }
                return upperCaseStudent;
            });

            // Eksik belge verilerini çek
            const eksikBelgeResponse = await fetch('http://localhost:5000/api/eksikBelgeler', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const eksikBelgeJsonData = await eksikBelgeResponse.json();
            // Öğrenci TC'lerine göre belge onay durumlarını güncelle
            const updatedStudentDocuments = {};
            eksikBelgeJsonData.forEach(item => {
                const { ogrenciTc, belge, isChecked } = item;
                if (!updatedStudentDocuments[ogrenciTc]) {
                    updatedStudentDocuments[ogrenciTc] = {};
                }
                updatedStudentDocuments[ogrenciTc][`${belge}Onay`] = isChecked;
            });

            // Her öğrenci için belge onaylarını saklayacak nesneyi oluştur
            const initialStudentDocuments = {};
            ogrencilerUpper.forEach(ogrenci => {
                if (!initialStudentDocuments[ogrenci.tc]) {
                    initialStudentDocuments[ogrenci.tc] = {};
                }
            });

            // Set states
            setOgrenciler(ogrencilerUpper);
            setSelectedStudentDocuments(updatedStudentDocuments);

            // Fetch selected students after all data is fetched
            fetchSelectedStudents();
        } catch (error) {
            console.error('Veri çekerken bir hata oluştu:', error);
        }
    };

    const fetchDepartments = async () => {
        try {
            const response = await fetch('http://localhost:5000/api/bolum', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const jsonData = await response.json();
            const departmentNames = jsonData.map(bolum => {
                // Bölüm adını büyük harfe çevir ve "i" harfini büyük "I" harfine dönüştür
                return bolum.isim.toUpperCase().replace(/i/g, 'I');
            });
            setDepartments(departmentNames);
        } catch (error) {
            console.error('Bölüm verilerini çekerken bir hata oluştu:', error);
        }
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

    const handleCommentChange = (e, ogrenci) => {
        const { value } = e.target;
        setSelectedComment(prevState => ({
            ...prevState,
            [ogrenci.tc]: value
        }));
    };

    const handleNewCommentButtonClick = (ogrenci) => {
        setIsAddingNewComment(isAddingNewComment === ogrenci.tc ? null : ogrenci.tc);
    };

    const handleNewCommentChange = (e, ogrenci) => {
        const { value } = e.target;
        setNewComment(prevState => ({
            ...prevState,
            [ogrenci.tc]: value
        }));
    };

    const handleOnayRedChange = (e, ogrenci, prevStudents) => {
        const selectedOnayRed = e.target.value;

        setSelectedStudentDetails(prevDetails => ({
            ...prevDetails,
            selectedOnayRed: selectedOnayRed,
        }));

        const updatedStudents = prevStudents.map(student => {
            if (student && student.tc === ogrenci?.tc) {
                return {
                    ...student,
                    onayred: selectedOnayRed
                };
            }
            return student;
        });

    };

    const handleForeignLanguageScoreChange = (e, ogrenci) => {
        const {value} = e.target;
        setForeignLanguageScores(prevState => ({
            ...prevState,
            [ogrenci.tc]: value
        }));
    };

    const handleSaveComment = async (ogrenci) => {
        try {
            const comment = isAddingNewComment === ogrenci.tc ? newComment[ogrenci.tc] || "" : selectedComment[ogrenci.tc] || "";

            if (!comment) {
                alert("Yorum boş olamaz.");
                return;
            }

            const selectedOnayRed = selectedStudentDetails?.selectedOnayRed || ogrenci.onayRed;

            if (!["Asil", "Yedek", "Red"].includes(selectedOnayRed)) {
                alert("Geçersiz onay/red seçeneği.");
                return;
            }

            const response = await fetch(`http://localhost:5000/api/basvuru?tc=${ogrenci.tc}`);
            if (!response.ok) {
                throw new Error('Başvuru verisi alınamadı.');
            }

            const allBasvuruData = await response.json();
            const basvuruData = allBasvuruData.find(data => data.tc === ogrenci.tc);
            if (!basvuruData || !basvuruData.basvuruId) {
                throw new Error('Öğrenciye ait başvuru verisi bulunamadı.');
            }

            const basvuruVerisi = {
                basvuruId: basvuruData._id,
                yorumlar: comment,
                onayRed: selectedOnayRed,
                tc: ogrenci.tc,
                yabanciDilPuani: setForeignLanguageScores("value")
            };
            const saveResponse = await fetch('http://localhost:5000/api/degerlendirme', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(basvuruVerisi)
            });

            if (saveResponse.ok) {
                alert("Değerlendirme başarıyla kaydedildi.");
                setIsAddingNewComment(false);
                setNewComment(prevState => ({
                    ...prevState,
                    [ogrenci.tc]: ""
                }));
                setForeignLanguageScores(prevState => ({
                    ...prevState,
                    [ogrenci.tc]: ""
                }));
                setSelectedComment(prevState => ({
                    ...prevState,
                    [ogrenci.tc]: comment
                }));
                setFilteredStudents(prevStudents => {
                    return prevStudents.map(student => {
                        if (student.tc === ogrenci.tc) {
                            return { ...student, yorum: comment };
                        }
                        return student;
                    });
                    
                });
            } else {
                alert("Yorum veritabanına gönderilirken bir hata oluştu: " + saveResponse.statusText);
            }
        } catch (error) {
            alert("Yorum eklerken bir hata oluştu: " + error.message);
        }
    };

    const handleSaveForeignLanguageScore = async (ogrenci) => {
        try {
            const yabanciDilPuani = foreignLanguageScores[ogrenci.tc] || "";
    
            if (!yabanciDilPuani) {
                alert("Yabancı dil puanı boş olamaz.");
                return;
            }
    
            // Başvuru verisini al
            const response = await fetch(`http://localhost:5000/api/basvuru?tc=${ogrenci.tc}`);
            if (!response.ok) {
                throw new Error('Başvuru verisi alınamadı.');
            }
    
            const allBasvuruData = await response.json();
            const basvuruData = allBasvuruData.find(data => data.tc === ogrenci.tc);
            if (!basvuruData || !basvuruData._id) {
                throw new Error('Öğrenciye ait başvuru verisi bulunamadı.');
            }
    
            const basvuruVerisi = {
                basvuruId: basvuruData._id,
                yabanciDilPuani: yabanciDilPuani,
                tc: ogrenci.tc
            };
    
            // Yabancı dil puanını kaydet
            const saveResponse = await fetch('http://localhost:5000/api/degerlendirme', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(basvuruVerisi)
            });
    
            if (!saveResponse.ok) {
                const errorData = await saveResponse.json();
                alert(`Yabancı dil puanı veritabanına gönderilirken bir hata oluştu: ${saveResponse.statusText}, Detay: ${errorData.message}`);
                return;
            }
    
            alert("Yabancı dil puanı başarıyla kaydedildi.");
    
            // Veriyi tekrar yükle
            const reloadResponse = await fetch(`http://localhost:5000/api/degerlendirme?tc=${ogrenci.tc}`);
            if (!reloadResponse.ok) {
                throw new Error('Veri tekrar yüklenirken bir hata oluştu.');
            }
    
            const updatedData = await reloadResponse.json();
            setForeignLanguageScores(prevState => ({
                ...prevState,
                [ogrenci.tc]: updatedData.yabanciDilPuani || yabanciDilPuani
            }));
    
            setFilteredStudents(prevStudents => {
                return prevStudents.map(student => {
                    if (student.tc === ogrenci.tc) {
                        return { ...student, yabanciDilPuani: updatedData.yabanciDilPuani || yabanciDilPuani };
                    }
                    return student;
                });
            });
        } catch (error) {
            alert("Yabancı dil puanı eklerken bir hata oluştu: " + error.message);
        }
    };
    
    const calculateStudentPoint = (student) => {
        const agnoYuzluk = student.agnoYuzluk;
        const yksSiralama = student.yerlestirmedeKullanilanPuan;
        const gecisTuru = student.gecisTuru ? student.gecisTuru.toUpperCase() : ""; // Geçiş türünü büyük harfe dönüştür, ancak varsa

        let point;
        // Geçiş Türüne göre farklı puan hesaplama
        switch (gecisTuru) {
            case "EKMADDE1":
                point = yksSiralama;
                break;
            case "KURUM İÇİ BAŞARIYA DAYALI":
            case "KURUM DIŞI BAŞARIYA DAYALI":
                point = (agnoYuzluk * 0.4) + (yksSiralama * 0.6);
                break;
            default:
                point = 0;
                break;
        }

        point = parseFloat(point.toFixed(2)); // Float olarak saklamak için

        return point;
    };

    const handleSortChange = (e) => {
        const selectedSortOption = e.target.value;
        // Sıralama seçeneği seçilince verileri yeniden çekmeye gerek yok
        if (selectedSortOption === "") {
            return;
        }

        let sortedFilteredStudents = [...filteredStudents]; // Filtrelenmiş öğrencileri kopyalayın
        // Sıralama seçeneğine göre sırala
        switch (selectedSortOption) {
            case "tc":
            case "isim":
            case "soyisim":
            case "basvurduguProgram":
            case "basvurduguOgretimTuru":
                sortedFilteredStudents.sort((a, b) => a[selectedSortOption].localeCompare(b[selectedSortOption]));
                break;
            case "puan":
                sortedFilteredStudents.sort((a, b) => calculateStudentPoint(b) - calculateStudentPoint(a));
                break;
            default:
                break;
        }
        setFilteredStudents(sortedFilteredStudents);
    };

    const openStudentDetailsModal = (ogrenci) => {
        setSelectedStudentDetails(ogrenci);
        setIsModalOpen(true);
    };

    const closeStudentDetailsModal = () => {
        setSelectedStudentDetails(null);
        setIsModalOpen(false);
    };

    const handleFilterChange = async (selectedDepartment, selectedClass, selectedGecisTuru) => {
        try {
            const response = await fetch('http://localhost:5000/api/degerlendirme', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const jsonData = await response.json();

            const filteredStudents = ogrenciler.map(ogrenci => {
                // Bölüm filtresi
                const isDepartmentMatch = selectedDepartment === "" || ogrenci.basvurduguProgram === selectedDepartment;
                // Sınıf filtresi
                const isClassMatch = selectedClass == "" || ogrenci.basvurduguSinif == selectedClass;
                // Geçiş Türü filtresi
                const isGecisTuruMatch = selectedGecisTuru == "" || ogrenci.gecisTuru == selectedGecisTuru;
                // Filtreleme kriterlerine uygunsa öğrencinin mevcut yorum ve onayRed değerlerini koru
                if (isDepartmentMatch && isClassMatch && isGecisTuruMatch) {
                    const degerlendirme = jsonData.find(data => data.tc === ogrenci.tc);
                    return {
                        ...ogrenci,
                        yorum: degerlendirme ? degerlendirme.yorumlar : "", // Yorum verisini ekle
                        onayRed: degerlendirme ? degerlendirme.onayRed : "",
                        yabanciDilPuani: degerlendirme ? degerlendirme.yabanciDilPuani : ""
                    };
                }
                return null;
            }).filter(Boolean);

            setFilteredStudents(filteredStudents);
        } catch (error) {
            console.error('Degerlendirme verilerini çekerken bir hata oluştu:', error);
        }
    };

    const handleDepartmentChange = (e) => {
        const selectedDepartment = e.target.value;
        setSelectedDepartment(selectedDepartment);
        handleFilterChange(selectedDepartment, selectedClass, selectedGecisTuru);
    };

    const handleClassChange = (e) => {
        const selectedClass = e.target.value;
        setSelectedClass(selectedClass);
        handleFilterChange(selectedDepartment, selectedClass, selectedGecisTuru);
    };

    const handleGecisTuruChange = (e) => {
        const selectedGecisTuru = e.target.value;
        setSelectedGecisTuru(selectedGecisTuru);
        handleFilterChange(selectedDepartment, selectedClass, selectedGecisTuru);
    };

    const handleDeleteAllEvalutions = async () => {
        const isConfirmed = window.confirm("Tüm başvuruları silmek istediğinizden emin misiniz?");
        if (isConfirmed) {
            try {
                const response = await fetch('http://localhost:5000/api/degerlendirme', {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (response.status === 200) {
                    console.log('Tüm değerlendirmeler başarıyla silindi.');
                    fetchData(); // Verileri güncelle
                } else {
                    const responseData = await response.json();
                    alert(responseData.error); // Hata mesajını kullanıcıya göster
                }
            } catch (error) {
                console.error('Değerlendirmeler silinirken bir hata oluştu:', error);
                alert('Değerlendirmeler silinirken bir hata oluştu. Lütfen tekrar deneyin.'); // Ağ hatası durumunda kullanıcıya bilgi ver
            }
        }
    };

    const handleCheckboxChange = async (e, ogrenci, belge) => {
        try {
            const isChecked = e.target.checked;

            // Öğrencinin TC'si
            const ogrenciTc = ogrenci.tc;

            // Öğrencinin belge durumunu kontrol et
            let currentDocumentStatus = selectedStudentDocuments[ogrenciTc]?.[`${belge}`];

            // Eğer öğrenciye ait bir kayıt yoksa veya mevcut kayıt false ise, yeni bir kayıt oluşturmak için POST isteği yap
            if (currentDocumentStatus === undefined || !currentDocumentStatus) {
                const createResponse = await fetch('http://localhost:5000/api/eksikBelgeler', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ ogrenciTc, belge, isChecked }) // Yeni kayıt bilgilerini istek gövdesine ekle
                });

                if (!createResponse.ok) {
                    throw new Error(`Yeni kayıt oluşturulurken bir hata oluştu: ${createResponse.statusText}`);
                }
            } else {
                // Önceden kaydedilmiş bir durum varsa, mevcut kaydı güncelle
                const updateResponse = await fetch(`http://localhost:5000/api/eksikBelgeler/${ogrenciTc}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ ogrenciTc, belge, isChecked })// Güncellenmiş belge durumu bilgisini istek gövdesine ekle
                });

                if (!updateResponse.ok) {
                    throw new Error(`Belge durumu güncellenirken bir hata oluştu: ${updateResponse.statusText}`);
                }
            }

            // Belge durumlarını güncelle
            const updatedStudentDocuments = { ...selectedStudentDocuments };
            if (!updatedStudentDocuments[ogrenciTc]) {
                updatedStudentDocuments[ogrenciTc] = {};
            }
            updatedStudentDocuments[ogrenciTc] = {
                ...updatedStudentDocuments[ogrenciTc],
                [`${belge}Onay`]: isChecked
            };

            // Belge durumlarını ayarla ve checkbox'u güncelle
            setSelectedStudentDocuments(updatedStudentDocuments);

            // Güncelleme başarılı olduğunda currentDocumentStatus'u güncelle
            currentDocumentStatus = isChecked;
            console.log("Güncellenmiş Belge Durumları:", updatedStudentDocuments); // Güncellenmiş belge durumlarını konsola yazdır
        } catch (error) {
            console.error('Belge durumu güncellenirken bir hata oluştu:', error.message);
        } finally {

        }
    };

    const handleDeleteAllDocuments = async () => {
        const isConfirmed = window.confirm("Tüm belgeleri silmek istediğinizden emin misiniz?");
        if (isConfirmed) {
            try {
                const response = await fetch('http://localhost:5000/api/eksikBelgeler', {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json'
                    }
                });

                if (response.ok) {
                    console.log('Tüm belgeler başarıyla silindi.');
                    // Verileri yeniden almak için fetchData işlevini çağır
                    fetchData();
                } else {
                    console.error('Belgeler silinirken bir hata oluştu:', response.statusText);
                    // Gerekirse burada bir hata bildirimi gösterilebilir
                }
            } catch (error) {
                console.error('Belgeler silinirken bir hata oluştu:', error.message);
                // Gerekirse burada bir hata bildirimi gösterilebilir
            }
        }
    };

    // Türkçe karakterleri yabancı karakterlerle değiştiren fonksiyon
     const replaceTurkishCharacters = (text) => {
        const turkishChars = {
            'ç': 'c',
            'ğ': 'g',
            'ı': 'i',
            'ö': 'o',
            'ş': 's',
            'ü': 'u',
            'Ç': 'C',
            'Ğ': 'G',
            'İ': 'I',
            'Ö': 'O',
            'Ş': 'S',
            'Ü': 'U'
        };

        return text.split('').map(char => turkishChars[char] || char).join('');
    };

    const generatePDF = () => {
        // Landscape modda yeni jsPDF nesnesi oluşturun
        const doc = new jsPDF({ orientation: 'landscape' });
        const title = ` ${selectedDepartment.toUpperCase()} BÖLÜMÜ ${selectedClass}. SINIF YATAY GEÇİŞ SONUÇLARI `;

        const replacedTitle = replaceTurkishCharacters(title);

        // Geçiş türüne göre başlıkları belirleyin
        const headers = selectedGecisTuru === 'EKMADDE1' ?
            [["TC", "Ad", "Soyad", "Kayitli Oldugu Kurum", "Kayitli Oldugu Program", "Kayitli Oldugu Sinif", "Yuksek Ogrenime Yerlestigi Yil", "Yerlestirmede Kullanilan Puan", "Yerlestirmede Kullanilan Puan Turu", "Not Sistemi", "AGNO", "Agirlikli Not Ortalamasi", "Basvurdugu Program", "Basvurdugu Ogretim Turu", "Basvurdugu Sinif", "Yabanci Dil Notu", "Basvuru Puani", "Sonuç", "Aciklama"]] :
            [["TC", "Ad", "Soyad", "Kayitli Oldugu Kurum", "Kayitli Oldugu Program", "Kayitli Oldugu Sinif", "Yuksek Ogrenime Yerlestigi Yil", "Yerlestirmede Kullanilan Puan", "Yerlestirmede Kullanilan Puan Turu", "Not Sistemi", "AGNO", "Agirlikli Not Ortalamasi", "Basvurdugu Program", "Basvurdugu Ogretim Turu", "Basvurdugu Sinif", "Yabanci Dil Notu", "Basvuru Puani", "Sonuç", "Aciklama"]];
        const filteredAndMappedStudents = filteredStudents
            .map(student => {
                const commonData = [
                    student.tc,
                    replaceTurkishCharacters(student.isim),
                    replaceTurkishCharacters(student.soyisim),
                    replaceTurkishCharacters(student.kayitliOlduguKurum),
                    replaceTurkishCharacters(student.kayitliOlduguProgram),
                    student.kayitliOlduguSinif,
                    student.yuksekogretimeYerlestigiYil,
                    student.yerlestirmedeKullanilanPuan,
                    replaceTurkishCharacters(student.puanTuru),
                    replaceTurkishCharacters(student.notSistemiTuru),
                    student.agnoDortluk,
                    student.agnoYuzluk,
                    replaceTurkishCharacters(student.basvurduguProgram),
                    replaceTurkishCharacters(student.basvurduguOgretimTuru),
                    student.basvurduguSinif,
                    student.yabanciDilPuani || "--",
                    calculateStudentPoint(student),
                    replaceTurkishCharacters(student.onayRed),
                    replaceTurkishCharacters(student.yorum)
                ];
                return commonData;
            });

        doc.setFontSize(9); // Başlık yazı boyutunu ayarlayın (örnek olarak 12)
        doc.text(replacedTitle, doc.internal.pageSize.width / 2, 20, { align: "center" });

        doc.autoTable({
            startY: 30,
            head: headers,
            margin: { top: 20, right: 8, bottom: 10, left: 8 },
            body: filteredAndMappedStudents,
            headStyles: {
                fontSize: 6.5 // Başlık yazı boyutunu küçült
            },
            styles: {
                fontSize: 5, // Genel yazı boyutunu küçült

            },
            columnStyles: {
                // Metin taşmasını önlemek için sütun genişliklerini ve stillerini ayarla
                0: { cellWidth: 'auto' },
                1: { cellWidth: 'auto' }, 
                2: { cellWidth: 'auto' }, 
                3: { cellWidth: 'auto' }, 
                5: { cellWidth: 'auto' }, 
                6: { cellWidth: 'auto' }, 
                7: { cellWidth: 'auto' }, 
                8: { cellWidth: 'auto' },
                9: { cellWidth: 'auto' },
                10: { cellWidth: 'auto' },
                11: { cellWidth: 'auto' },
                12: { cellWidth: 'auto' },
                13: { cellWidth: 'auto' },
                14: { cellWidth: 'auto' },
                15: { cellWidth: 'auto' },
                16: { cellWidth: 'auto' },
                17: { cellWidth: 'auto' },
                18: { cellWidth: 'auto' },
                // Diğer sütunlar için de benzer ayarları yapabilirsiniz
            }
        });

        doc.save("ogrenci_raporu.pdf");
    };

    return (
        <div style={{ overflowX: 'auto', padding: '10px', margin: '10px' }}>
            <div style={{ marginBottom: '10px' }}>
                <button onClick={handleDeleteAllEvalutions} style={{ ...buttonStyle, backgroundColor: 'red', }}>Tüm Değerlendirmeleri Sil</button>
                <button onClick={handleDeleteAllDocuments} style={{ ...buttonStyle, backgroundColor: 'red', }}>Tüm Belgeleri Sil</button>
                <button onClick={handleZoomInClick} style={{ ...buttonStyle, backgroundColor: '#ff9800', marginLeft: '16px', marginRight: '5px', }}>+</button>
                <button onClick={handleZoomOutClick} style={{ ...buttonStyle, backgroundColor: '#607d8b' }}>-</button>
                <select value={zoomLevel} onChange={(e) => setZoomLevel(parseInt(e.target.value))} style={selectStyle}>
                    {[...Array(9)].map((_, index) => (
                        <option key={index} value={(index + 1) * 25}>{(index + 1) * 25}%</option>
                    ))}
                </select>
                <select
                    value={selectedDepartment}
                    onChange={handleDepartmentChange}
                    style={{ ...selectStyle, marginLeft: '100px', width: '165px', }}
                >
                    <option value="">Bölüm Seçiniz</option>
                    {departments.map((department, index) => (
                        <option key={index} value={department}>{department}</option>
                    ))}
                </select>

                <select value={selectedClass} onChange={handleClassChange} style={{ ...selectStyle, marginLeft: '10px', width: '165px', }}>
                    <option value="">Sınıf Seçiniz</option>
                    {classes.map((classItem, index) => (
                        <option key={index} value={classItem}>{classItem}</option>
                    ))}
                </select>
                <select value={selectedGecisTuru} onChange={handleGecisTuruChange} style={{ ...selectStyle, marginLeft: '10px', width: '165px', }}>
                    <option value="">Geçiş Türü Seçiniz</option>
                    <option value="EKMADDE1">Ek Madde 1</option>
                    <option value="KURUM İÇİ BAŞARIYA DAYALI">Kurum İçi Başarı</option>
                    <option value="KURUM DIŞI BAŞARIYA DAYALI">Kurum Dışı Başarı</option>
                </select>

                <select onChange={handleSortChange} style={sortStyle}>
                    <option value="">Sıralama Seçeneği</option>
                    <option value="tc">TC'ye Göre</option>
                    <option value="isim">İsme Göre</option>
                    <option value="puan">Puana Göre</option>
                    {/* Diğer sıralama kriterleri buraya eklenebilir */}
                </select>
                <button onClick={generatePDF} style={{ ...buttonStyle, backgroundColor: '#4CAF50', marginLeft: '1255px', marginTop: '8px', fontSize: "17px" }}>PDF Oluştur</button>
            </div>
            <h2 style={headerStyle}>Öğrenci Listesi</h2>
            <div style={{ overflowX: 'auto', margin: '0 -5px' }}>
                <table style={{ ...tableStyle, zoom: `${zoomLevel}%` }}>
                    <thead>
                        <tr>
                            <th style={{ ...tableHeaderStyle, width: '80px' }}>TC</th>
                            <th style={{ ...tableHeaderStyle, width: '80px' }}>İsim</th>
                            <th style={{ ...tableHeaderStyle, width: '80px' }}>Soyisim</th>
                            <th style={{ ...tableHeaderStyle, width: '50px', }}>Puan</th>
                            <th style={tableHeaderStyle}>Yorumlar</th>
                            <th style={tableHeaderStyle}>Onay-Red</th>
                            <th style={{ ...tableHeaderStyle, width: '190px' }}>Eksik Belgeler</th>
                            <th style={{ ...tableHeaderStyle, width: '100px' }}>Yabancı Dil Puanı</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredStudents.map((ogrenci, index) => (
                            <tr key={ogrenci.tc} style={index % 2 === 0 ? evenRowStyle : {}}>
                                <td style={tableCellStyle} onClick={() => openStudentDetailsModal(ogrenci)}>{ogrenci.tc}</td>
                                <td style={tableCellStyle} onClick={() => openStudentDetailsModal(ogrenci)}>{ogrenci.isim}</td>
                                <td style={tableCellStyle} onClick={() => openStudentDetailsModal(ogrenci)}>{ogrenci.soyisim}</td>
                                <td style={{ ...tableCellStyle, fontSize: '11px', fontWeight: 'bold' }}>
                                    {calculateStudentPoint(ogrenci)}
                                </td>
                                <td style={tableCellStyle}>
                                    {isAddingNewComment === ogrenci.tc ? (
                                        <React.Fragment>
                                            <input
                                                type="text"
                                                value={newComment[ogrenci.tc] || ""}
                                                onChange={(e) => handleNewCommentChange(e, ogrenci)}
                                                style={{ ...inputStyle, marginRight: '5px', width: '375px' }}
                                            />
                                            <button onClick={() => handleSaveComment(ogrenci)} style={{ ...saveButtonStyle, marginLeft: '5px' }}>Kaydet</button>
                                            <button onClick={() => setIsAddingNewComment(null)} style={{ ...cancelButtonStyle, marginLeft: '5px' }}>İptal</button>
                                        </React.Fragment>
                                    ) : (
                                        <React.Fragment>
                                            <select
                                                value={ogrenci.yorum || ""}
                                                onChange={(e) => {
                                                    handleCommentChange(e, ogrenci);
                                                    const newCommentValue = e.target.value;
                                                    setFilteredStudents(prevStudents => {
                                                        const updatedStudents = prevStudents.map(student => {
                                                            if (student.tc === ogrenci.tc) {
                                                                return { ...student, yorum: newCommentValue };
                                                            }
                                                            return student;
                                                        });
                                                        return updatedStudents;
                                                    });
                                                }}
                                                style={{ ...selectStyle, marginRight: '20px', maxWidth: '350px', minWidth: '100px', maxHeight: '21px', fontSize: '10px', transform: 'translateX(0%)' }}
                                            >
                                                <option value="">Yorum Seç</option>
                                                <option value="Dil belgesi ibraz edilmemiştir.">Dil belgesi ibraz edilmemiştir.</option>
                                                <option value="Ders planında yer alan derslerin en az birinden kalmıştır.">Ders planında yer alan derslerin en az birinden kalmıştır.</option>
                                                <option value="Ders planında yer alan tüm derslerini almamıştır.">Ders planında yer alan tüm derslerini almamıştır.</option>
                                                <option value="Öğrencinin kayıtlı olduğu sınıf ile başvurduğu sınıf arasında uygunluk bulunmamaktadır.">Öğrencinin kayıtlı olduğu sınıf ile başvurduğu sınıf arasında uygunluk bulunmamaktadır.</option>
                                            </select>

                                            <button onClick={() => handleSaveComment(ogrenci)} style={{ ...saveButtonStyle, marginLeft: '5px' }}>Kaydet</button>
                                            <button
                                                onClick={() => handleNewCommentButtonClick(ogrenci)}
                                                style={{
                                                    ...saveButtonStyle,
                                                    backgroundColor: selectedComment[ogrenci.tc] ? '#ff9800' : '#607d8b' // Yorum seçildiğinde yeşil, seçilmediğinde gri renk
                                                }}
                                            >
                                                Elle Giriş
                                            </button>
                                        </React.Fragment>
                                    )}
                                </td>

                                <td style={tableCellStyle}>
                                    <select
                                        value={ogrenci.onayRed || ""}
                                        onChange={(e) => {
                                            handleOnayRedChange(e, ogrenci, prevStudents);
                                            const newOnayRedValue = e.target.value;
                                            setFilteredStudents(prevStudents => {
                                                const updatedStudents = prevStudents.map(student => {
                                                    if (student.tc === ogrenci.tc) {
                                                        return { ...student, onayRed: newOnayRedValue };
                                                    }
                                                    return student;
                                                });
                                                return updatedStudents;
                                            });
                                        }}
                                        style={{ ...selectStyle, marginLeft: '25px', maxWidth: '110px', minWidth: '110px', maxHeight: '21px', fontSize: '10px', transform: 'translateX(-10%)' }}
                                    >
                                        <option value="">Onay/Red Seç</option>
                                        <option value="Asil">Asil</option>
                                        <option value="Yedek">Yedek</option>
                                        <option value="Red">Red</option>
                                    </select>
                                </td>

                                <td style={tableCellStyle}>
                                    <div style={{ fontSize: '11px', marginBottom: '5px', marginTop: '5px', textAlign: 'left' }}>
                                        <label style={{ display: 'block', marginBottom: '3px' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedStudentDocuments[ogrenci.tc]?.belge1Onay || false}
                                                onChange={(e) => handleCheckboxChange(e, ogrenci, 'belge1')}
                                            />
                                            Öğrenci belgesi
                                        </label>
                                    </div>
                                    {/* Diğer checkbox'lar için aynı yapıyı kullanabilirsiniz */}

                                    <div style={{ fontSize: '11px', marginBottom: '5px', marginTop: '5px', textAlign: 'left' }}>
                                        <label style={{ display: 'block', marginBottom: '3px' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedStudentDocuments[ogrenci.tc]?.belge2Onay || false}
                                                onChange={(e) => handleCheckboxChange(e, ogrenci, 'belge2')}
                                            />
                                            ÖSYM Sınav Sonuç belgesinin İnternet çıktısı
                                        </label>
                                    </div>

                                    <div style={{ fontSize: '11px', marginBottom: '5px', marginTop: '5px', textAlign: 'left' }}>
                                        <label style={{ display: 'block', marginBottom: '3px' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedStudentDocuments[ogrenci.tc]?.belge3Onay || false}
                                                onChange={(e) => handleCheckboxChange(e, ogrenci, 'belge3')}
                                            />
                                            ÖSYM Yerleştirme belgesinin İnternet çıktısı
                                        </label>
                                    </div>

                                    <div style={{ fontSize: '11px', marginBottom: '5px', marginTop: '5px', textAlign: 'left' }}>
                                        <label style={{ display: 'block', marginBottom: '3px' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedStudentDocuments[ogrenci.tc]?.belge4Onay || false}
                                                onChange={(e) => handleCheckboxChange(e, ogrenci, 'belge4')}
                                            />
                                            Not belgesi (Transkript)
                                        </label>
                                    </div>

                                    <div style={{ fontSize: '11px', marginBottom: '5px', marginTop: '5px', textAlign: 'left' }}>
                                        <label style={{ display: 'block', marginBottom: '3px' }}>
                                            <input
                                                type="checkbox"
                                                checked={selectedStudentDocuments[ogrenci.tc]?.belge5Onay || false}
                                                onChange={(e) => handleCheckboxChange(e, ogrenci, 'belge5')}
                                            />
                                            Dil Hazırlık veya Yeterlik belgesi
                                        </label>
                                    </div>
                                </td>

                                <td style={tableCellStyle}>
                                    <input
                                        type="number"
                                        value={foreignLanguageScores[ogrenci.tc] || ""}
                                        onChange={(e) => handleForeignLanguageScoreChange(e, ogrenci)}
                                        style={{ width: '80px' }}
                                    />
                                    <button onClick={() => handleSaveForeignLanguageScore(ogrenci)} style={{ ...saveButtonStyle, marginLeft: '5px' }}>Kaydet</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {isModalOpen && (
                <div className="modal" style={openModalStyle}>
                    <div className="modal-content" style={modalContentStyle}>
                        <span className="close" style={closeModalStyle} onClick={closeStudentDetailsModal}>&times;</span>
                        <h2>Öğrenci Detayları</h2>
                        {selectedStudentDetails && (
                            <div>
                                <p><strong>TC:</strong> {selectedStudentDetails.tc}</p>
                                <p><strong>İsim:</strong> {selectedStudentDetails.isim}</p>
                                <p><strong>Soyisim:</strong> {selectedStudentDetails.soyisim}</p>
                                <p><strong>Kayıtlı Olduğu Kurum:</strong> {selectedStudentDetails.kayitliOlduguKurum}</p>
                                <p><strong>Kayıtlı Olduğu Program:</strong> {selectedStudentDetails.kayitliOlduguProgram}</p>
                                <p><strong>Kayıtlı Olduğu Sınıf:</strong> {selectedStudentDetails.kayitliOlduguSinif}</p>
                                <p><strong>Yükseköğretime Yerleştiği Yıl:</strong> {selectedStudentDetails.yuksekogretimeYerlestigiYil}</p>
                                <p><strong>Yerleştirmede Kullanılan Puan:</strong> {selectedStudentDetails.yerlestirmedeKullanilanPuan}</p>
                                <p><strong>Puan Türü:</strong> {selectedStudentDetails.puanTuru}</p>
                                <p><strong>Not Sistemi Türü:</strong> {selectedStudentDetails.notSistemiTuru}</p>
                                <p><strong>AGNO 4'lük:</strong> {selectedStudentDetails.agnoDortluk}</p>
                                <p><strong>AGNO 100'lük:</strong> {selectedStudentDetails.agnoYuzluk}</p>
                                <p><strong>Başvurduğu Program:</strong> {selectedStudentDetails.basvurduguProgram}</p>
                                <p><strong>Başvurduğu Öğretim Türü:</strong> {selectedStudentDetails.basvurduguOgretimTuru}</p>
                                <p><strong>Başvurduğu Sınıf:</strong> {selectedStudentDetails.basvurduguSinif}</p>
                                <p><strong>Yabancı Dil Puanı:</strong> {selectedStudentDetails.yabanciDilPuani}</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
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
    width: '90%',
    margin: '0 auto',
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
    fontSize: '11px',
};

const evenRowStyle = {
    backgroundColor: 'rgba(107, 194, 204, 0.1)' // Çift satırlar için tatlı ve saydam renk (Mavi ile yeşil arasında)
};

const buttonCommonStyle = {
    fontSize: '10px',
    borderRadius: '4px',
    color: 'white',
    border: '2px solid',
    padding: '3px 6px',
};

const saveButtonStyle = {
    ...buttonCommonStyle,
    fontSize: '12px',
    backgroundColor: '#4CAF50', // Canlı yeşil tonu
};

const cancelButtonStyle = {
    ...buttonCommonStyle,
    fontSize: '12px',
    backgroundColor: '#607d8b', // Gri tonu
};

const selectStyle = {
    padding: '4px',
    borderRadius: '5px',
    fontSize: '14px',
    textAlign: 'center',
};
const inputStyle = {
    width: '50%',
    height: '90%',
    fontSize: '12px',

};
const sortStyle = {
    padding: '4px',
    borderRadius: '5px',
    width: 'auto',
    minWidth: '170px',
    fontSize: '14px',
    marginLeft: '138px',
};

const modalStyle = {
    display: 'none',
    position: 'fixed',
    zIndex: '1',
    left: '0',
    top: '0',
    width: '100%',
    height: '100%',
    overflow: 'auto',
    backgroundColor: 'rgba(0,0,0,0.4)',
};

const modalContentStyle = {
    backgroundColor: '#fefefe',
    margin: '10% auto',
    padding: '20px',
    border: '1px solid #888',
    width: '50%',
};

const closeModalStyle = {
    color: '#aaaaaa',
    float: 'right',
    fontSize: '28px',
    fontWeight: 'bold',
    cursor: 'pointer'
};

const openModalStyle = {
    ...modalStyle,
    display: 'block',
};
