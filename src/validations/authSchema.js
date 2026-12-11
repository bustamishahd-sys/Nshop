import * as yup from "yup";
import i18n from "../i18n";

export const registerSchema = yup.object({

  fullName: yup.string()
    .required(() => i18n.t("validation.nameRequired"))
    .min(3, () => i18n.t("validation.nameMin", { min: 3 })),

  userName: yup.string()
    .required(() => i18n.t("validation.userNameRequired"))
    .min(3, () => i18n.t("validation.userNameMin", { min: 3 })),

  email: yup.string()
    .required(() => i18n.t("validation.emailRequired"))
    .email(() => i18n.t("validation.invalidEmail")),

  password: yup.string()
    .required(() => i18n.t("validation.passwordRequired"))
    .min(8, () => i18n.t("validation.passwordMin", { min: 8 }))
    .matches(
      /[A-Z]/,
      () => i18n.t("validation.passwordUppercase")
    )
    .matches(
      /[a-z]/,
      () => i18n.t("validation.passwordLowercase")
    )
    .matches(
      /[0-9]/,
      () => i18n.t("validation.passwordNumber")
    )
    .matches(
      /[^a-zA-Z0-9]/,
      () => i18n.t("validation.passwordSpecial")
    ),

  confirmPassword: yup.string()
    .required(() => i18n.t("validation.confirmPasswordRequired"))
    .oneOf(
      [yup.ref("password")],
      () => i18n.t("validation.passwordMismatch")
    ),

  phoneNumber: yup.string()
    .required(() => i18n.t("validation.phoneRequired"))
    .matches(
      /^[0-9]{10}$/,
      () => i18n.t("validation.invalidPhone")
    ),

  agreeToTerms: yup.boolean()
    .oneOf(
      [true],
      () => i18n.t("validation.agreeToTerms")
    )
    .required(() => i18n.t("validation.agreeToTerms")),
});


export const loginSchema = yup.object({

  email: yup.string()
    .required(() => i18n.t("validation.emailRequired"))
    .email(() => i18n.t("validation.invalidEmail")),

  password: yup.string()
    .required(() => i18n.t("validation.passwordRequired")),
});


export const forgotPasswordSchema = yup.object({

  email: yup.string()
    .required(() => i18n.t("validation.emailRequired"))
    .email(() => i18n.t("validation.invalidEmail")),
});


export const otpSchema = yup.object({

  code: yup.string()
    .required(() => i18n.t("validation.codeRequired")),
});


export const resetPasswordSchema = yup.object({

  code: yup.string()
    .required(() => i18n.t("validation.codeRequired")),

  newPassword: yup.string()
    .required(() => i18n.t("validation.newPasswordRequired"))
    .min(8, () => i18n.t("validation.passwordMin", { min: 8 })),

  confirmPassword: yup.string()
    .required(() => i18n.t("validation.confirmPasswordRequired"))
    .oneOf(
      [yup.ref("newPassword")],
      () => i18n.t("validation.passwordMismatch")
    ),
});