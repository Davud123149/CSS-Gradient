import React from "react";
import { Box, Text } from "@chakra-ui/react";

const GradientPreview = ({ gradient }) => {
  const gradientCSS =
    gradient.type === "linear"
      ? `linear-gradient(${gradient.angle}deg, ${gradient.colors
          .map((c) => `${c.color} ${c.position}%`)
          .join(", ")})`
      : `radial-gradient(${gradient.colors
          .map((c) => `${c.color} ${c.position}%`)
          .join(", ")})`;

  return (
    <Box
      flex="2"  
      bg={gradientCSS}
      borderRadius="2xl"
      shadow="lg"
      minH="400px"
      display="flex"
      alignItems="center"
      justifyContent="center"
      transition="all 0.3s ease"
    >
      <Text bg="rgba(0,0,0,0.4)" p={3} borderRadius="xl">
        background: {gradientCSS}
      </Text>
    </Box>
  );
};

export default GradientPreview;
