import { addcategorymodel } from "../model/addcategorySchema.js";
import { addproductmodel } from "../model/AddproductSchema.js";
import { cartmodel } from "../model/addtocart.js";
import { signupmodel } from "../model/signupSchema.js";
import { LocalStorage } from "node-localstorage";

var localStorage = new LocalStorage("./scratch");


// ================= SIGNUP =================
export const getsignup = (req, res) => {
  res.render("signup");
};

export const postsignup = async (req, res) => {
  try {
    const { username, email, phone, password } = req.body;
    const imagefile = req.file.filename;


    const user = await signupmodel.create({
      username,
      email,
      phone,
      password,
      image:imagefile
    });

    // ✅ store MongoDB _id only
    localStorage.setItem("User", user._id.toString());

    if (user.role === "admin") {
      res.redirect("/adminpanel");
    } else {
      res.redirect("/");
    }
  } catch (error) {
    console.log(error);
  }
};


// ================= LOGIN =================
export const getlogin = async (req, res) => {
  const userId = localStorage.getItem("User");

  if (!userId) {
    return res.render("login");
  }

  // if already logged in → go profile
  return res.redirect("/userprofile");
};

export const postlogin = async (req, res) => {
  try {
    const { loginemail, loginpassword } = req.body;

    const user = await signupmodel.findOne({ email: loginemail });

    if (!user) {
      return res.send("User not found");
    }

    if (user.password !== loginpassword) {
      return res.send("Wrong password");
    }

    // ✅ store ID
    localStorage.setItem("User", user._id.toString());

    if (user.role === "admin") {
      res.redirect("/adminpanel");
    } else {
      res.redirect("/");
    }

  } catch (error) {
    console.log(error);
  }
};


// ================= USER PROFILE =================
export const userprofile = async (req, res) => {
  try {
    const userId = localStorage.getItem("User");

    if (!userId) {
      return res.redirect("/login");
    }

    const user = await signupmodel.findById(userId);

    if (!user) {
      localStorage.removeItem("User");
      return res.redirect("/login");
    }

    res.render("userprofile", { user });

  } catch (error) {
    console.log(error);
  }
};


// ================= LOGOUT =================
export const logout = (req, res) => {
  localStorage.removeItem("User");
  res.redirect("/");
};


// ================= LANDING PAGE =================
export const gethome = async (req, res) => {
  const addproducts = await addproductmodel.find({ isshow: false });
  res.render("landingpage", { addproducts });
};


// ================= ADMIN PANEL =================
export const getadminpanel = async (req, res) => {
  const addproducts = await addproductmodel.find({ isshow: false });
  res.render("adminpanel", { addproducts });
};


// ================= ADD PRODUCT =================
export const getaddproduct = async (req, res) => {
     const categories = await addcategorymodel.find()
res.render("addproducts",{ categories:categories })
};

export const postaddproduct = async (req, res) => {
  try {
    const { proName, proPrice, proCategory } = req.body;
    const imagefile = req.file.filename;

    await addproductmodel.create({
      proName,
      proPrice,
      proCategory,
      image: imagefile,
    }).then(()=>{
      console.log('okk')
    }).catch(()=>{
      console.log(error,'rtgh')
    })

   res.redirect("/addproduct")



  } catch (error) {
    console.log(error);
  }
};


// ================= DELETE PRODUCT =================
export const deleteproducts = async (req, res) => {
  try {
    const { productid } = req.query;

    await addproductmodel.updateOne(
      { _id: productid },
      { $set: { isshow: true } }
    );

    res.redirect("/adminpanel");
  } catch (error) {
    console.log(error);
  }
};

//==================  TRASH BIN ================
export const gettrash= async (req,res)=>{
  const deletedProducts = await addproductmodel.find({ isshow: true });
  res.render('dustbin',{ deletedProducts: deletedProducts})
}

//===============RESTORE=============
export const restoreproducts = async (req, res) => {
  try {
    const { productid } = req.query;

    await addproductmodel.updateOne(
      { _id: productid },
      { $set: { isshow: false } }
    );

    res.redirect("/trash");
  } catch (error) {
    console.log(error);
  }
};


// ================= CART =================
export const getcartpage = async (req, res) => {
  try {
    const userId = localStorage.getItem("User");
    const cartItems=await cartmodel.find({userId:userId})
    .populate('productId')
    res.render('cartpage',{cartItems})

  } catch (error) {
    console.log(error);
  }
};

export const postcart = async (req, res) => {
  try {
    const { productId } = req.body;
    const userId = localStorage.getItem("User");

    console.log("PRODUCT:", productId);
    console.log("USER:", userId);

    if (!userId) return res.redirect("/login");

    const existingcart = await cartmodel.findOne({ userId, productId });

    if (existingcart) {
      existingcart.quantity += 1;
      await existingcart.save();
    } else {
      await cartmodel.create({
        userId,
        productId,
        quantity: 1
      });
    }

    res.redirect("/cart");
  } catch (error) {
    console.log(error);
  }
};

// ================= REMOVE FROM CART =================
export const removeFromCart = async (req, res) => {
  try {
    const { cartId } = req.body;

    await cartmodel.findByIdAndDelete(cartId);

    res.redirect("/cart"); // or /cartpage (use your route)
  } catch (error) {
    console.log(error);
  }
};

//=============WOMEN==============
export const getwomen=async(req,res)=>{
  const addproducts=await addproductmodel.find({
    proCategory:"Women"
  })
res.render('women',{addproducts:addproducts})
}

//===========MEN==============
export const getmen=async(req,res)=>{
  const addproducts=await addproductmodel.find({
    proCategory:"Men"
  })
res.render('men',{addproducts:addproducts})
}

// =========MORE PRODUCT DETAILS=========
export const getmoredetails = async (req, res) => {
  try {
    const { productid } = req.query;

    const product = await addproductmodel.findById(productid);

    if (!product) {
      return res.send("Product not found");
    }

    res.render("productdetails", { product });
  } catch (error) {
    console.log(error);
    res.send("Invalid Product ID");
  }
};

//add category
export const addcategory = async (req,res)=>{

const { category } = req.body

await addcategorymodel.create({ category })

res.redirect("/addproduct")

}

//delete category
export const deletecategory=async(req,res)=>{
  const{categoryid}=req.query
  console.log(req.query)
  await addcategorymodel.deleteOne(
    {_id:categoryid}
  )
    res.redirect("/addproduct")

}