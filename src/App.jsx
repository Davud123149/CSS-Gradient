import React, { useState } from "react";
import { Flex, Heading } from "@chakra-ui/react";
import GradientForm from "./component/GradientForm";
import GradientPreview from "./component/GradientPreview";

const App = () => {
  const [gradient, setGradient] = useState({
    type: "linear",
    angle: 90,
    colors: [
      { color: "#ff0000", position: 0 },
      { color: "#0000ff", position: 100 },
    ],
  });

  return (
    <Flex minH="100vh" bg="gray.900" color="white" direction="column" p={6}>
      <Heading mb={6} textAlign="center">
        CSS Gradient Generator
      </Heading>

      <Flex gap={6} direction={{ base: "column", md: "row" }}>
        <GradientForm gradient={gradient} setGradient={setGradient} />
        <GradientPreview gradient={gradient} />
      </Flex>
    </Flex>
  );
};

export default App;
