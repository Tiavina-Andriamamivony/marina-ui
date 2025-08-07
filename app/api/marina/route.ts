import { NextResponse } from 'next/server';

// Route API pour interagir avec l'API externe Marina
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const laza = searchParams.get('laza');

  if (!laza) {
    return NextResponse.json({ error: "Le paramètre 'laza' est manquant." }, { status: 400 });
  }

  const MARINA_API_URL = 'https://marina-tiavina.onrender.com/marina';
  const url = `${MARINA_API_URL}?laza=${encodeURIComponent(laza)}`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json({ error: errorData.error || 'Erreur de l\'API externe.' }, { status: response.status });
    }
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Erreur lors de la récupération depuis l\'API Marina :', error);
    return NextResponse.json({ error: 'Échec de la connexion à l\'API Marina.' }, { status: 500 });
  }
}
