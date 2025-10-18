import * as yup from "yup";

const colorStopSchema = yup.object({
  color: yup.string().required("Color is required"),
  position: yup
    .number()
    .min(0, "Position must be between 0 and 100")
    .max(100, "Position must be between 0 and 100")
    .required("Position is required"),
});

export const gradientSchema = yup.object({
  type: yup.string().oneOf(["linear", "radial"]).required("Type is required"),
  angle: yup
    .number()
    .when("type", {
      is: "linear",
      then: yup.number().min(0).max(360).required("Angle is required for linear gradient"),
      otherwise: yup.number().notRequired(),
    }),
  colors: yup.array().of(colorStopSchema).min(2, "At least two colors are required"),
});
