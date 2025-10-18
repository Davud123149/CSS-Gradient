import React, { useEffect } from "react";
import {
  Box,
  Button,
  Flex,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useForm, useFieldArray, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

const colorStopSchema = yup.object({
  color: yup.string().required("Color is required"),
  position: yup
    .number()
    .min(0, "Position must be between 0 and 100")
    .max(100, "Position must be between 0 and 100")
    .required("Position is required"),
});

const gradientSchema = yup.object({
  type: yup.string().oneOf(["linear", "radial"]).required(),
  angle: yup
    .number()
    .min(0)
    .max(360)
    .when("type", {
      is: "linear",
      then: yup.number().required(),
      otherwise: yup.number().notRequired(),
    }),
  colors: yup.array().of(colorStopSchema).min(2).required(),
});

const GradientForm = ({ gradient, setGradient }) => {
  const {
    control,
    register,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
    resolver: yupResolver(gradientSchema),
    defaultValues: gradient,
  });

  const { fields, append, remove, update } = useFieldArray({
    control,
    name: "colors",
  });

  // Watch all form values
  const formValues = watch();

  // Update parent gradient state on form change (live update)
  useEffect(() => {
    if (!errors.type && !errors.angle && !errors.colors) {
      setGradient(formValues);
    }
  }, [formValues, errors, setGradient]);

  return (
    <Box
      bg="gray.800"
      p={5}
      borderRadius="2xl"
      flex="1"
      shadow="lg"
      minW={{ base: "100%", md: "350px" }}
    >
      <Text fontSize="xl" fontWeight="bold" mb={3}>
        Parametrler
      </Text>

      <Box mb={4}>
        <Text mb={1} fontWeight="medium">
          Qradient növü:
        </Text>
        <Stack direction="row" spacing={4}>
          <label>
            <input
              type="radio"
              value="linear"
              {...register("type")}
              defaultChecked={gradient.type === "linear"}
            />{" "}
            Xətti
          </label>
          <label>
            <input
              type="radio"
              value="radial"
              {...register("type")}
              defaultChecked={gradient.type === "radial"}
            />{" "}
            Radial
          </label>
        </Stack>
        {errors.type && (
          <Text color="red.400" fontSize="sm" mt={1}>
            {errors.type.message}
          </Text>
        )}
      </Box>

      {formValues.type === "linear" && (
        <Box mb={4}>
          <Text mb={1} fontWeight="medium">
            Bucaq: {formValues.angle}°
          </Text>
          <Input
            type="range"
            min="0"
            max="360"
            {...register("angle", { valueAsNumber: true })}
          />
          {errors.angle && (
            <Text color="red.400" fontSize="sm" mt={1}>
              {errors.angle.message}
            </Text>
          )}
        </Box>
      )}

      <Box mb={2}>
        <Text fontWeight="medium" mb={2}>
          Rəng duracaqları:
        </Text>
        <Stack spacing={3}>
          {fields.map((field, index) => (
            <Flex key={field.id} align="center" gap={2}>
              <Controller
                name={`colors.${index}.color`}
                control={control}
                render={({ field }) => (
                  <Input
                    type="color"
                    {...field}
                    width="60px"
                    height="40px"
                    padding="0"
                  />
                )}
              />
              <Controller
                name={`colors.${index}.position`}
                control={control}
                render={({ field }) => (
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    {...field}
                    width="80px"
                    bg="gray.700"
                    color="white"
                  />
                )}
              />
              <Button
                colorScheme="red"
                size="sm"
                onClick={() => {
                  if (fields.length <= 2) return;
                  remove(index);
                }}
              >
                Sil
              </Button>
            </Flex>
          ))}
        </Stack>
      </Box>

      <Button
        colorScheme="teal"
        w="full"
        mt={4}
        onClick={() => append({ color: "#00ff00", position: 50 })}
      >
        Rəng əlavə et
      </Button>
    </Box>
  );
};

export default GradientForm;
