import RegisterForm from "../../components/RegisterForm";

export const metadata = { title: "Бүртгүүлэх | BookMart" };

export default function RegisterPage() {
  return (
    <section className="form-wrap">
      <h1>Бүртгүүлэх</h1>
      <p className="muted">BookMart-д бүртгүүлж, дуртай номоо хадгал.</p>
      <RegisterForm />
    </section>
  );
}