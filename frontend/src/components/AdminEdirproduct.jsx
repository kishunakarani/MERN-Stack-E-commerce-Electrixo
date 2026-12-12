import React, { useState } from "react";
import { CgClose } from "react-icons/cg";
import ProductCategory from "../helpers/ProductCategory";
import { FaCloudUploadAlt } from "react-icons/fa";
import Uploadimage from "../helpers/Uploadimage";
import Displayimage from "../components/Displayimage";
import { MdDelete } from "react-icons/md";
import summaryAPI from "../common";
import { toast } from 'react-toastify'

const AdminEdirproduct = ({ onClose,productdata }) => {
  const [data, setdata] = useState({
    ...productdata ,
    productName: productdata?.productName,
    brandName: productdata?.brandName,
    category: productdata?.category,
    ProductImage: productdata?.ProductImage || [],
    description: productdata?.description,
    price: productdata?.price,
    sellingPrice: productdata?.sellingPrice,
  });

  // const [uploadProductImageInput, setuploadProductImageInput] = useState("");
  const [openfullscreenimage, setopenfullscreenimage] = useState(false);
  const [fullscreenimage, setfullscreenimage] = useState("");

  const handleOnChange = (e) => {

      const { name,value} = e.target

      setdata((preve) => {
      return {
        ...preve,
        [name]: value,
      };
    });
  };

  const handleUploadProduct = async(e) => {
    const file = e.target.files[0];
    // setuploadProductImageInput(file.name);
    // console.log("file", file);

    const uploadimagecloudinary = await Uploadimage(file);

    // console.log("Cloudinary result:", uploadimagecloudinary);
  // console.log("Image URL:", uploadimagecloudinary.url);

    setdata((preve) => {
      return {
        ...preve,
        ProductImage: [...preve.ProductImage, uploadimagecloudinary.url],
        
      };
     
    });

    // console.log("upload Image", uploadimagecloudinary.url);
    
  };

  
  const handleDeleteProductImage = async (index) => {
    console.log("image index", index);

    const newproductimage = [...data.ProductImage];
    newproductimage.splice(index, 1);

    setdata((preve) => {
      return {
        ...preve,
        ProductImage: [ newproductimage ],
      };
    });
  };

  // upload product

    const handleSubmit = async(e) => {
      e.preventDefault();
      // console.log("data",data);

      const response = await fetch(summaryAPI.updateproduct.url,{
        method : summaryAPI.updateproduct.method,
        credentials : "include",
        headers : {
          "content-type" : "application/json"
        },
        body : JSON.stringify(data)
      })

        const responseData = await response.json()

        if(responseData.success){
          toast.success(responseData?.message)
          onClose()
          fetchdata()
        }

        if(responseData.error){
          toast.error(responseData?.message)
        }

    }



  return (
    <div className="fixed w-full h-full bg-slate-200 bg-opacity-35 top-0 bottom-0 left-0 right-0 flex justify-center items-center">
      <div className="bg-white p-4 rounded w-full max-w-2xl h-full max-h-[80%] overflow-hidden">
        <div className="flex justify-between items-center pb-3 ">
          <h2 className="font-bold text-lg">Edit product</h2>
          <div
            className="w-fit ml-auto text-2xl hover:text-red-600 cursor-pointer"
            onClick={onClose}
          >
            <CgClose></CgClose>
          </div>
        </div>

        <form className="grid p-4 gap-2 overflow-y-scroll h-full pb-5" onSubmit={handleSubmit}>
          <label htmlFor="productName">Product Name:</label>
          <input
            type="text"
            id="productName"
            placeholder="Enter product name"
            name="productName"
            value={data.productName}
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          ></input>

          <label htmlFor="brandName" className="mt-3">
            Brand Name:
          </label>
          <input
            type="text"
            id="brandName"
            placeholder="Enter Brand name"
            name="brandName"
            value={data.brandName}
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          ></input>

          <label htmlFor="category" className="mt-3"> Category : </label>
          <select required value={data.category} name="category" onChange={handleOnChange} className="p-2 bg-slate-100 border rounded">
          <option value={""}>Select Category</option>
            {
            ProductCategory.map((el, index) => {
              return (
                <option value={el.value} key={el.value + index}>
                  {el.label}
                </option>
              );
            })}
          </select>

          <label htmlFor="ProductImage" className="mt-3">
            Product Image :
          </label>
          <label htmlFor="uploadImageInput">
            <div className="p-2 bg-slate-100 border rounded h-32 w-full flex justify-center items-center cursor-pointer">
              <div className="text-slate-500 flex justify-center items-center flex-col gap-2">
                <span className="text-4xl">
                  <FaCloudUploadAlt></FaCloudUploadAlt>
                </span>
                <p className="text-sm">Upload Product Image</p>
                <input
                  type="file"
                  id="uploadImageInput"
                  className="hidden"
                  onChange={handleUploadProduct}
                ></input>
              </div>
            </div>
          </label>
          <div>
            {data?.ProductImage[0] ? (
              <div className="flex items-center gap-2">
                {data.ProductImage.map((el, index) => {
                  return (
                    <div className="relative group">
                      <img
                        src={el}
                        alt={el}
                        width={100}
                        height={100}
                        className="bg-slate-100 border cursor-pointer"
                        onClick={() => {
                          setopenfullscreenimage(true);
                          setfullscreenimage(el);
                        }}
                      ></img>

                      <div
                        className="absolute bottom-0 right-0 p-1 text-white bg-red-600 rounded-full hidden group-hover:block cursor-pointer"
                        onClick={() => handleDeleteProductImage(index)}
                      >
                        <MdDelete></MdDelete>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-red-600 text-xs">
                {" "}
                *please provide upload image
              </p>
            )}
          </div>


          <label htmlFor="price" className="mt-3">Price :</label>
          <input
            type="number"
            id="price"
            placeholder="Enter price"
            name="price"
            value={data.price}
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          ></input>

          <label htmlFor="sellingPrice" className="mt-3">selling Price:</label>
          <input
            type="number"
            id="sellingPrice"
            placeholder="Enter sellingPrice"
            name="sellingPrice"
            value={data.sellingPrice}
            onChange={handleOnChange}
            className="p-2 bg-slate-100 border rounded"
            required
          ></input>


            <label htmlFor="description" className="mt-3">description :</label>
            <textarea className="h-28 bg-slate-100 border resize-none p-1" 
            placeholder="enter product description" 
            rows={3} 
            onChange={handleOnChange}
            name="description"
            value={data.description}
            >
            </textarea>

          <button className="px-3 py-2 bg-red-600 text-white mb-10 hover:bg-red-700">
            Update Product
          </button>
        </form>
      </div>

      {/* display image full screen */}
      {openfullscreenimage && (
        <Displayimage
          onClose={() => setopenfullscreenimage(false)}
          imgurl={fullscreenimage}
        ></Displayimage>
      )}
    </div>
  );
};

export default AdminEdirproduct;
