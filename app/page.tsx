'use client'

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from 'lucide-react';

export default function MarinaSolver() {
  const [proposition, setProposition] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setResult(null);
    setError(null);
    setIsLoading(true);

    try {
      // Appel à notre route API interne qui proxy l'API Marina
      const response = await fetch(`/api/marina?laza=${encodeURIComponent(proposition)}`);
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Une erreur inconnue est survenue.');
      } else {
        setResult(data.result);
      }
    } catch (err) {
      console.error('Erreur de récupération :', err);
      setError('Échec de la connexion au serveur. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4 dark:bg-gray-950">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Marina SAT Solver</CardTitle>
          <CardDescription>
            Entrez une proposition logique pour vérifier sa satisfiabilité en utilisant {"l'"}API Marina.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4">
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="proposition">Proposition</Label>
              <Input
                id="proposition"
                placeholder="(a&b | c)->d <-> ~e"
                value={proposition}
                onChange={(e) => setProposition(e.target.value)}
                required
                disabled={isLoading}
              />
              <p className="text-sm text-muted-foreground">
                Exemple : {'`zazavavindrano & zazavavindrano -> ( (~ swim_warm -> red) & (blue | ~ red) & (live_corals -> ~ eat_shrimps) & (eat_shrimps <-> swim_warm) & (blue -> (swim_warm & live_corals)) & (swim_warm -> blue) )`'}
              </p>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Résolution...
                </>
              ) : (
                'Résoudre la proposition'
              )}
            </Button>
          </form>
          {result && (
            <div className="grid gap-2">
              <Label>Résultat</Label>
              <Textarea
                value={result}
                readOnly
                className="min-h-[80px] font-mono"
              />
            </div>
          )}
          {error && (
            <div className="text-red-500 text-sm">
              Erreur : {error}
            </div>
          )}
        </CardContent>
        <CardFooter className="text-sm text-muted-foreground">
          Propulsé par {"l'"}API Marina SAT Solver.
        </CardFooter>
      </Card>
    </div>
  );
}
