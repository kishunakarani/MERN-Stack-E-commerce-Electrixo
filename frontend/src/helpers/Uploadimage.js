  // const cloudName = import.meta.env.VITE_CLOUD_NAME_CLOUDINARY;

  // console.log("Cloud Name:", cloudName);

  const url = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME_CLOUDINARY}/image/upload`

  const Uploadimage = async(image) =>  {

      const formData = new FormData()
      formData.append("file",image)
      formData.append("upload_preset","Electrixo")

    const dataResponse = await fetch(url,{
      method : "post",
      body : formData
    })

    // console.log("clouldinary response",dataResponse);
    
    
    const response =   await dataResponse.json()

    // const responseJson = await response.json();
    // console.log("Cloudinary response:", response);
    // console.log("url:", response.url);
    // console.log("secure_url:", response.secure_url);

      return response;


  }

  export default Uploadimage