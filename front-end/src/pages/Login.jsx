import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import Button from "../Components/Shared/Button";
import Title from "../Components/Shared/Title";
import bgImage from "../assets/images/bg.png";
import useLogin from "../hook/useLogin";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const nav = useNavigate();
  const { login, loading } = useLogin();

  const validationSchema = Yup.object({
    email: Yup.string().email("Invalid email").required(),
    password: Yup.string().min(6, "Min 6 chars").required(),
  });

  const handleSubmit = async (values) => {
    try {
      const data = await login(values.email, values.password);
      if (data === "success") {
        nav("/home");
        toast.success("Login successful!");
      } else {
        toast.error("Password or email wrong");
      }
    } catch (err) {
      toast.error(err.message || "Something went wrong");
    }
  };

  return (
    <div
      className="h-screen w-screen bg-cover bg-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <Formik
        initialValues={{ email: "", password: "" }}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting }) => (
          <Form
            className="flex flex-col justify-around items-center 
              bg-white h-[390px] w-[390px] rounded-sm p-[14px]
              absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <Title Title={"Login"} TitleStyle="text-[27px] text-[#000b37]" />

            <div className="flex flex-col gap-[8px] w-[100%]">
              <div className="flex flex-col gap-[8px]">
                <label className="text-[15px] font-semibold">Email</label>
                <Field
                  name="email"
                  type="text"
                  className="border-2 border-blue-500 rounded-md p-2 h-[38px] w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>

              <div className="flex flex-col gap-[8px]">
                <label className="text-[15px] font-semibold">Password</label>
                <Field
                  name="password"
                  type="password"
                  className="border-2 border-blue-500 rounded-md p-2 h-[38px] w-full focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
            </div>

            <Button
              type="submit"
              label={loading || isSubmitting ? "Logging in..." : "Submit"}
              tailcss={`bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg
                shadow-md hover:bg-blue-700 hover:shadow-lg
                transition-colors duration-300 ease-in-out`}
            />
          </Form>
        )}
      </Formik>
    </div>
  );
}
