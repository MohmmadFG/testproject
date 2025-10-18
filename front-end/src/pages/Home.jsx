import Button from "../Components/Shared/Button";
import { Link } from "react-router-dom";
export default function Home() {
  const classstylelinks =
    "px-4 py-2 bg-blue-100 border border-blue-300 rounded-md text-[#5f9ea0] font-semibold  hover:bg-blue-500 hover:text-white transition-colors duration-300 cursor-pointer";
  return (
    <div className="flex flex-col">
      <div className="flex flex-row justify-between p-[10px] items-center bg-[cadetblue]">
        <h1 className="text-center text-[17px] text-[white] font-bold">
          Management system
        </h1>

        <Button
          type="button"
          label="logout"
          tailcss={`bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg
                shadow-md hover:bg-blue-700 hover:shadow-lg
                transition-colors duration-300 ease-in-out`}
        ></Button>
      </div>

      <Link className={classstylelinks} to={"/home/product/all-product"}>
        all product
      </Link>
      <Link className={classstylelinks} to={"/home/product/all-variants"}>
        all variation
      </Link>
      <Link className={classstylelinks} to={"/home/product/new-product"}>
        new product
      </Link>
      <Link className={classstylelinks} to={"/home/product/new-variation"}>
        new variation
      </Link>
      <Link className={classstylelinks} to={"/home/product/change"}>
        update product
      </Link>
      <Link className={classstylelinks} to={"/home/product/variation/change"}>
        update variation
      </Link>
      <Link className={classstylelinks} to={"/home/product/remove"}>
        delate product
      </Link>
      <Link className={classstylelinks} to={"/home/product/variation/remove"}>
        delate variation
      </Link>
      <Link className={classstylelinks} to={"/home/report/category"}>
        report Category
      </Link>
    </div>
  );
}
