import React, { useState } from "react";
import ROLE from "../common/role";
import { IoMdClose } from "react-icons/io";
import summaryAPI from "../common";
import { toast } from "react-toastify";

const Changeuserrole = ({
      name,
      email,
      role,
      userId,
      onClose,
      callfunc
        }) => {

    const [userrole,setuserrole] =  useState(role)

    const handleOnChageSelect = (e) => {

        setuserrole(e.target.value)

        console.log(e.target.value);
        
    }

    const updateUserrole = async() => {
        const fetchResponse = await fetch(summaryAPI.updateuser.url,{
            method : summaryAPI.updateuser.method,
            credentials : 'include',
            headers : {
                "content-type" : "application/json"
            },
            body : JSON.stringify({
                userId:userId,
                role : userrole
            })
        })

        const Responsedata = await fetchResponse.json()

        if(Responsedata.success){
          toast.success(Responsedata.message)
          onClose()
          callfunc()
        }

        console.log("role updated",Responsedata);
        
    }

  return (
    <div className="fixed top-0 bottom-0 left-0 right-0 w-full h-full z-10 flex justify-between items-center bg-slate-200 bg-opacity-50">
      <div className="mx-auto bg-white shadow-md p-4 w-full max-w-sm">

        <button className="block ml-auto" onClick={onClose}>
            <IoMdClose></IoMdClose>
        </button>


        <h1 className="pb-4 text-lg font-medium">Change User Role</h1>

        <p>Name: {name}</p>
        <p>Email : {email}</p>



        <div className="flex items-center justify-between my-4">
            <p>Role:</p>
        <select className="border px-4 py-1" value={userrole} onChange={handleOnChageSelect}>
          {
          Object.values(ROLE).map(el => {
            return (
                 <option value={el} key={el}>{el}</option>
            )
          })
          }
        </select>
        </div>

        <button className="w-fit mx-auto block border py-1 px-3 rounded-full bg-red-600  text-white hover:bg-red-700" onClick={updateUserrole}> Change Role</button>
      </div>

    </div>
  );
};

export default Changeuserrole;
