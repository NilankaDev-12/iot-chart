type NumericCardProps = {
  label: string;
  value: number;
  unit: string;
};

export default function NumericCard({ label, value, unit }: NumericCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md text-center">
      <p className="text-lg font-medium">{label}</p>
      <p className="text-4xl font-bold mt-3">
        {value} {unit}
      </p>
    </div>
  );
}
