import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import summaryAPI from "../common";
import { toast } from "react-toastify";
import moment from "moment";
import { MdModeEdit } from "react-icons/md";
import Changeuserrole from "../components/Changeuserrole";

const Allusers = () => {
  const [alluser, setallusers] = useState([]);

  const [openupdaterole, setopenupdaterole] = useState(false);
  const [updateuserdetails, setupdateuserdetails] = useState({
    email: "",
    name: "",
    role: "",
    _id : ""
  });

  const fetchallusers = async () => {
    const fetchdata = await fetch(summaryAPI.alluser.url, {
      method: summaryAPI.alluser.method,
      credentials: "include",
    });

    const dataResponse = await fetchdata.json();

    if (dataResponse.success) {
      setallusers(dataResponse.data);
    }

    if (dataResponse.error) {
      toast.error(dataResponse.message);
    }

    // console.log("dataResponse", dataResponse);
  };

  useEffect(() => {
    fetchallusers();
  }, []);
  return (
    <div className="bg-white pb-4">
      <table className="w-full usertable">
        <thead>
          <tr className="bg-black text-white">
            <th>Sr.</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Create Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody className="">
          {alluser.map((el, index) => {
            return (
              <tr>
                <td>{index + 1}</td>
                <td>{el?.name}</td>
                <td>{el?.email}</td>
                <td>{el?.role}</td>
                <td>{moment(el?.createdAt).format("LL")}</td>
                <td>
                  <button
                    className="bg-green-100 p-2 rounded-full cursor-pointer hover:bg-green-500 hover:text-white"
                    onClick ={() => {
                      setupdateuserdetails(el);
                      setopenupdaterole(true);
                    }}
                  > 
                    <MdModeEdit></MdModeEdit>
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {openupdaterole && (
        <Changeuserrole
          onClose={() => setopenupdaterole(false)}
          name={updateuserdetails.name}
          email={updateuserdetails.email}
          role={updateuserdetails.role}
          userId = {updateuserdetails._id}
          callfunc = {fetchallusers}
        ></Changeuserrole>
      )}
    </div>
  );
};

export default Allusers;
