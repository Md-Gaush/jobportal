import { setCompanies } from "@/redux/companySlice";
import { COMPANY_API_END_POINT } from "@/utils/constant";
import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

const useGetAllCompany = () => {
  const dispatch = useDispatch();

  // useEffect(() => {
  //   const fetchAllCompanies = async () => {
  //     try {
  //       const res = await axios.get(
  //         `${COMPANY_API_END_POINT}/get`,
  //         {
  //           withCredentials: true,
  //         }
  //       );

  //       console.log("dekho iss",res?.data)
  //       dispatch(setCompanies(res?.data?.companies));

  //     } catch (error) {
  //       console.log("Status:", error.message);
  //       console.log("Error:", error.message);

  //       toast.error(
  //         error.response?.data?.message || "Something went wrong!"
  //       );
  //     }
  //   };

  //   fetchAllCompanies();
  // }, [dispatch]);
};

export default useGetAllCompany;