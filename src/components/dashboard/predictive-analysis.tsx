"use client";
import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wand2 } from "lucide-react";
import { useApp } from "@/contexts/app-provider";
import type { PredictedSpending } from "@/lib/types";
import { Skeleton } from "@/components/ui/skeleton";

export function PredictiveAnalysis() {
  const { getSpendingPrediction } = useApp();
  const [prediction, setPrediction] = useState<{
    predictedSpending: PredictedSpending[];
    insights: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handlePredict = async () => {
    setIsLoading(true);
    const result = await getSpendingPrediction();
    setPrediction(result);
    setIsLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Predictive Analysis</CardTitle>
        <CardDescription>
          Use AI to forecast your future spending habits.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!prediction && !isLoading && (
          <Button onClick={handlePredict} className="w-full">
            <Wand2 className="mr-2 h-4 w-4" />
            Generate Forecast
          </Button>
        )}
        {isLoading && (
            <div className="space-y-2">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
            </div>
        )}
        {prediction && !isLoading && (
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">AI Insights</h4>
              <p className="text-sm text-muted-foreground">
                {prediction.insights}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Predicted Spending</h4>
              <ul className="space-y-2">
                {prediction.predictedSpending.map((item) => (
                  <li
                    key={item.category}
                    className="flex justify-between text-sm"
                  >
                    <span>{item.category}</span>
                    <span className="font-medium">
                      ${item.predictedAmount.toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <Button onClick={handlePredict} variant="outline" className="w-full">
                <Wand2 className="mr-2 h-4 w-4" />
                Regenerate
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
