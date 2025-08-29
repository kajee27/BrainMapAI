import { BrainCircuit } from 'lucide-react';

const LoadingScreen = () => {
  const steps = [
    "Processing Image",
    "Extracting Text (OCR)",
    "Analyzing Content",
    "Generating Mind Map",
    "Creating Quiz"
  ];

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center">
      <div className="text-center">
        <BrainCircuit className="h-16 w-16 text-primary mx-auto mb-6 animate-pulse" />
        <h1 className="text-4xl font-bold text-primary mb-4">BrainMap AI is Thinking...</h1>
        <p className="text-lg text-text mb-8">Hang tight while we transform your content.</p>

        <div className="w-full max-w-md mx-auto">
          <div className="relative pt-1">
            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-primary/20">
              <div style={{ width: "100%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary animate-pulse"></div>
            </div>
          </div>
          <div className="flex justify-between text-sm text-text">
            {steps.map((step, index) => (
              <span key={index}>{step}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
