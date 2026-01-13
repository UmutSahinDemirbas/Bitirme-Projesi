import React, { useState } from 'react';

export default function AGNOHesaplama() {
    const [agnoDortluk, setAGNODortluk] = useState('');
    const [agnoYuzluk, setAGNOYuzluk] = useState('');
    const [calculatedAGNO, setCalculatedAGNO] = useState('');
    const [missingAGNOType, setMissingAGNOType] = useState('');

    const handleAGNODortlukChange = (e) => {
        setAGNODortluk(e.target.value);
    };

    const handleAGNOYuzlukChange = (e) => {
        setAGNOYuzluk(e.target.value);
    };

    const handleHesaplaClick = () => {
        if (agnoDortluk && agnoYuzluk) {
            alert("Lütfen sadece bir alanı doldurun.");
            return;
        }

        if (agnoDortluk) {
            const calculatedAGNOYuzluk = calculateAGNOYuzluk(agnoDortluk);
            setCalculatedAGNO(calculatedAGNOYuzluk);
            setMissingAGNOType('100lük');
        } else if (agnoYuzluk) {
            const calculatedAGNODortluk = calculateAGNODortluk(agnoYuzluk);
            setCalculatedAGNO(calculatedAGNODortluk);
            setMissingAGNOType('4lük');
        } else {
            alert("Lütfen bir alanı doldurun.");
        }
    };

    const calculateAGNOYuzluk = (agnoDortluk) => {
        // 4'lük AGNO'yu 100'lük AGNO'ya dönüştürme işlemi
        const agnoYuzluk = 30 + ((agnoDortluk - 1) * 70 / 3);
        return (parseFloat(agnoYuzluk) ).toFixed(2);
    };

    const calculateAGNODortluk = (agnoYuzluk) => {
        // 100'lük AGNO'yu 4'lük AGNO'ya dönüştürme işlemi
        const agnoDortluk = (((parseFloat(agnoYuzluk) - 30) * 3) / 70)+1;
        return parseFloat(agnoDortluk.toFixed(2));
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
            <h2>AGNO Hesaplama</h2>
            <div>
                <label>
                    4 lük AGNO:
                    <input type="number" value={agnoDortluk} onChange={handleAGNODortlukChange} />
                </label>
            </div>
            <div style={{ marginTop: '10px' }}>
                <label>
                    100 lük AGNO:
                    <input type="number" value={agnoYuzluk} onChange={handleAGNOYuzlukChange} />
                </label>
            </div>
            <div style={{ marginTop: '20px' }}>
                <button onClick={handleHesaplaClick}>Hesapla</button>
            </div>
            {calculatedAGNO && <p>Eksik olan AGNO: {calculatedAGNO} ({missingAGNOType} sistemi)</p>}
        </div>
    );
}
