import * as yup from 'yup'
export const registerSchema = yup.object({
fullName:yup.string().required("Full Name Is Required")
.min(3,"Full Name must be at least 3 char"),
userName:yup.string().required("User Name Is Required")
.min(3,"User Name must be at least 3 char"),
email:yup.string().required("Email Is Required").email("Invalid Email Format"),

password: yup.string()
  .required("Password is required")
  .min(8, "Password must be at least 8 characters")
  .matches(/[A-Z]/, "Password must contain an uppercase letter")
  .matches(/[a-z]/, "Password must contain a lowercase letter")
  .matches(/[0-9]/, "Password must contain a number")
  .matches(
    /[^a-zA-Z0-9]/,
    "Password must contain a special character"
  ),

confirmPassword: yup.string()
  .required("Confirm Password Is Required")
  .oneOf([yup.ref("password")], "Passwords must match"),
phoneNumber: yup.string()
  .required("Phone Number Is Required")
  .matches(/^[0-9]{10}$/, "Phone Number must be exactly 10 digits"),
agreeToTerms: yup.boolean()
  .oneOf([true], "You must agree to the Terms & Conditions")
  .required("You must agree to the Terms & Conditions"),
})

export const loginSchema = yup.object({
  email: yup.string()
    .required("Email Is Required")
    .email("Invalid Email Format"),

  password: yup.string()
    .required("Password Is Required"),
});
export const forgotPasswordSchema = yup.object({
  email: yup.string()
    .required("Email is required")
    .email("Invalid email format"),
});
export const otpSchema = yup.object({
  code: yup
    .string()
    .required("Verification code is required"),
});

export const resetPasswordSchema = yup.object({
  code: yup.string()
    .required("Verification code is required"),

  newPassword: yup.string()
    .required("New password is required")
    .min(8, "Password must be at least 8 characters"),

  confirmPassword: yup.string()
    .required("Please confirm your password")
    .oneOf([yup.ref("newPassword")], "Passwords must match"),
});