const express=require("express");
const router = express.Router();

// Diğer route dosyalarını içe aktarmak
const ogrenciRoute = require("./ogrenciler.js");
const basvuruRoute = require("./basvurular.js");
const bolumRoute = require("./bolumler.js");
const bolumYabanciDilRoute = require("./bolumYabanciDiller.js");
const degerlendirmeRoute = require("./degerlendirmeler.js");
const tabanPuanRoute = require("./tabanPuanlar.js");
const gecisTuruRoute = require("./gecisTurleri.js");
const uyelikBilgileriRoute = require("./uyelikBilgileri.js");
const yabanciDilYeterlilikRoute = require("./yabanciDilYeterlilikleri.js");
const eksikBelgelerRoute = require("./eksikBelgeler.js");


//Her rotayı ilgili yol altında kullanıyoruz
router.use("/ogrenci",ogrenciRoute);
router.use("/basvuru",basvuruRoute);
router.use("/bolum",bolumRoute);
router.use("/bolumYabanciDil",bolumYabanciDilRoute);
router.use("/degerlendirme",degerlendirmeRoute);
router.use("/tabanPuan",tabanPuanRoute);
router.use("/gecisTuru",gecisTuruRoute);
router.use("/uyelikBilgileri",uyelikBilgileriRoute);
router.use("/yabanciDilYeterlilik",yabanciDilYeterlilikRoute);
router.use("/eksikBelgeler", eksikBelgelerRoute);


module.exports = router;