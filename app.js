// Requiring module
const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose')
const multer = require('multer')
const { gethome, getadminpanel, getaddproduct, postaddproduct, deleteproducts, getcartpage, getsignup, getlogin, postsignup, postlogin, postcart, logout, userprofile, gettrash, restoreproducts, getwomen, getmen, removeFromCart, getmoredetails, addcategory, deletecategory } = require('./controller/controller');
const { isloginned } = require('./middleware/isloginned');
const { addproduct } = require('./model/AddproductSchema');
dotenv.config()

// Creating express object
const app = express();

//mongoose
const dburl=process.env.DBURL
mongoose.connect(dburl)
.then(()=>{
  console.log('MONGOOSE CONNECTED')
}).catch((error)=>{
  console.log('MONGOOSE FAILED')
})

//multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/image');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  }
});
const upload = multer({ storage});

//MIDDLE WARE
app.use(express.json())
app.use(express.urlencoded())
app.use('/image', express.static('public/image'));


app.set('view engine','ejs')
app.set('views','view')

// Handling GET request
app.get('/', gethome)

//signup
app.get('/signup',getsignup)
app.post('/postsignup',upload.single("image"),postsignup)

//login
app.get('/login',getlogin)
app.post('/postlogin',postlogin)

//logout
app.get('/logout',logout)

//user profile
app.get('/userprofile',userprofile)

//get admin panel
app.get('/adminpanel',getadminpanel)

//get add product
app.get('/addproduct',isloginned,getaddproduct)
app.post('/postaddproduct',upload.single("image"),postaddproduct)

//get delete product
app.get('/delete',deleteproducts)

//-------TRASH BIN---------
app.get('/trash',gettrash)

//------RESTORE---------
app.get('/restore',restoreproducts)

//show cart page
app.get('/cart',isloginned,getcartpage)
app.post('/cart',postcart)

//remove cart
app.post("/cart-delete",removeFromCart);

//WOMEN
app.get('/women',getwomen)

//MEN
app.get('/men',getmen)

//MORE PRODUCT DETAILS
app.get('/moredetails',getmoredetails)

//add category
app.post('/addcategory',addcategory)

//delte category
app.get('/delteCategory',deletecategory)

// Port Number
const PORT = process.env.PORT 

// Server Setup
app.listen(PORT,console.log(
  `Server started on port ${PORT}`));