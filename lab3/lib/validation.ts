export type FormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  category: string;
};

export type FormErrors = Partial<Record<keyof FormData, string>>;

export const initialForm: FormData = {
  name: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  category: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9]{8}$/;

export function validate(form: FormData): FormErrors {
  const errors: FormErrors = {};

  if (!form.name.trim()) {
    errors.name = "Нэрээ оруулна уу.";
  } else if (form.name.trim().length < 2) {
    errors.name = "Нэр хамгийн багадаа 2 тэмдэгт байна.";
  }

  if (!form.email.trim()) {
    errors.email = "Email хаягаа оруулна уу.";
  } else if (!emailPattern.test(form.email)) {
    errors.email = "Зөв email хаяг оруулна уу.";
  }

  if (!form.phone.trim()) {
    errors.phone = "Утасны дугаараа оруулна уу.";
  } else if (!phonePattern.test(form.phone)) {
    errors.phone = "Утасны дугаар 8 оронтой тоо байна.";
  }

  if (form.password.length < 8) {
    errors.password = "Нууц үг хамгийн багадаа 8 тэмдэгт байна.";
  }

  if (!form.confirmPassword) {
    errors.confirmPassword = "Нууц үгээ дахин оруулна уу.";
  } else if (form.confirmPassword !== form.password) {
    errors.confirmPassword = "Нууц үг таарахгүй байна.";
  }

  if (!form.category) {
    errors.category = "Дуртай ангилалаа сонгоно уу.";
  }

  return errors;
}