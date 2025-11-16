export type SensorData = {
  temperature: number;
  humidity: number;
  timestamp: string;
};

export async function GET() {
  const data: SensorData = {
    temperature: 28.4,
    humidity: 65.2,
    timestamp: new Date().toISOString(),
  };

  return Response.json(data);
}
