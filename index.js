const { initilizationData } = require("./db/db.connect");
const Books = require("./models/book.models");
initilizationData();
const express = require("express");
const app = express();
app.use(express.json());

const cors=require("cors");
app.use(cors());



async function createNewBook(bookData) {
    try {
        const saveBook = new Books(bookData);
        const addbook = await saveBook.save();
        return addbook;
    } catch (error) {
        throw error;
    }
};

app.post("/books",async(req,res)=>{
    try{
   const addBook = await createNewBook(req.body);
   if(addBook){
    res.status(200).json({message:"Added Successfully",book:addBook})
   }else{
    res.status(404).json({error:"Not found"})
   }
    }catch(error){
        res.status(500).json({error:"Failed books not found"})
    }
})
//Question 3:
async function readAllBook(){
    try{
   const readBook=await Books.find();
   return readBook;
    }catch(error){
        throw error;
    }
}
app.get("/books",async(req,res)=>{
    try{
   const readBook = await readAllBook();
   if(readBook){
    res.status(201).json({message:"Get the data",book:readBook})
   }else{
    res.status(404).json({error:"Not found"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get data"})
    }
})
//Question 4:
async function getTitle(title){
    try{
  const bookTitle=await Books.findOne({title:title});
  return bookTitle;
    }catch(error){
        throw error;
    }
}

app.get("/books/:bookTitle",async(req,res)=>{
    try{
    const getBook= await getTitle(req.params.bookTitle);
    if(getBook){
        res.status(201).json({message:"Get data successfully",book:getBook})
    }else{
        res.status(404).json({error:"Not found"})
    }
    }catch(error){
        res.status(500).json({error:"Failed not get data"})
    }
})
//Question 5:
async function getAuthor(author){
    try{
    const getAuthorName=await Books.find({author:author});
    return getAuthorName
    }catch(error){
        res.status(500).json({error:"failed not found"})
    }
}

app.get("/books/author/:author",async(req,res)=>{
    try{
   const getAuthorN=await getAuthor(req.params.author);
   if(getAuthorN){
    res.status(200).json({message:"Get the data",book:getAuthorN})
   }else{
    res.status(404).json({error:"Not found"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get data"})
    }
})
//Question 6:
async function getGenre(genre){
    try{
   const getData = await Books.find({genre:genre});
   return getData
    }catch(error){
        throw error;
    }
}
app.get("/books/genre/:genreName",async(req,res)=>{
    try{
   const getGenreName=await getGenre(req.params.genreName);
   if(getGenreName){
    res.status(201).json({message:"Get data successfully",book:getGenreName})
   }else{
    res.status(404).json({error:"Data not found"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not get data"})
    }
})
//Question 7:
async function getYear(releaseYear){
    try{   
   const getAllYear = await Books.find({publishedYear:releaseYear});
   console.log(getAllYear)
   return getAllYear
    }catch(error){
        throw error
    }
}
app.get("/books/releaseYear/:publishedYear",async(req,res)=>{
    try{
   const bookYear = await getYear(req.params.publishedYear);
   if(bookYear){
    res.status(200).json({message:"Get the data successfully",book:bookYear})
   }else{
    res.status(404).json({error:"Not found data"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not found"})
    }
})
//Question 8:
async function updataRating(getId,updateRating){
    try{
   const update = await Books.findByIdAndUpdate(getId,updateRating,{new:true});
   console.log(update)
   return update;
    }catch(error){
        throw error;
    }
}
app.post("/book/:bookId",async(req,res)=>{
    try{
    const updateData = await updataRating(req.params.bookId,req.body);
    if(updateData){
        res.status(200).json({message:"Updated successfully",book:updateData})
    }else{
        res.status(404).json({error:"Book does not exist"})
    }
    }catch(error){
        res.status(500).json({error:"Failed not found"})
    }
})
//Question 9:
async function updateTwoKey(getTitle,updatePublish,){
    try{
  const updateData=await Books.findOneAndUpdate({title:getTitle},updatePublish,{new:true});
  return updateData;
    }catch(error){
        throw error;
    }
}
app.post("/books/:booktitle",async(req,res)=>{
    try{
   const updateTitle=await updateTwoKey(req.params.booktitle,req.body);
   if(updateTitle){
    res.status(200).json({message:"Updated successfully",book:updateTitle})
   }else{
    res.status(404).json({error:"Book does not exist"})
   }
    }catch(error){
        res.status(500).json({error:"Failed not found data"})
    }
});
//Question 10:
async function deleteId (useId){
    try{
   const deleteById =await Books.findByIdAndDelete(useId);
   return deleteById;
    }catch(error){
        throw error;
    }
}
app.delete("/books/:bookId",async(req,res)=>{
    try{
   const deleteById=await deleteId(req.params.bookId);
   if(deleteById){
    res.status(201).json({message:"Deleted Successfully"})
   }else{
    res.status(404).json({error:"Book not found"})
   }
    }catch(error){
        res.status(500).json({error:"Failed noy found"})
    }
})

app.get("/",(req,res)=>{
    res.send("connected")
})
const PORT=process.env.PORT || 3000;
app.listen(PORT ,()=>{
    console.log("Server running on port",PORT)
})