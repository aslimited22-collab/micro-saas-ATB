'use client';

import { useState } from 'react';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { generateAIReading } from '@/lib/actions/readings';
import { READING_TYPE_LABELS, READING_TYPES } from '@/lib/constants/enums';
import { Sparkles, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

export default function GenerateReadingPage() {
  const [customerName, setCustomerName] = useState('');
  const [question, setQuestion] = useState('');
  const [readingType, setReadingType] = useState('');
  const [moodContext, setMoodContext] = useState('');
  const [generatedReading, setGeneratedReading] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const handleGenerate = async () => {
    if (!customerName || !question || !readingType) {
      toast.error('Preencha os campos obrigatórios');
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateAIReading({
        customerName,
        question,
        readingType,
        moodContext,
      });
      setGeneratedReading(result);
      toast.success('Leitura gerada com sucesso!');
    } catch (error) {
      toast.error('Erro ao gerar leitura');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedReading);
    setIsCopied(true);
    toast.success('Copiado para área de transferência');
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="flex flex-col">
      <Header 
        title="Gerar Leitura com IA" 
        description="Assistente inteligente para criar leituras de tarot"
      />
      
      <div className="p-6">
        <div className="grid gap-6 md:grid-cols-2">
          {/* Input Form */}
          <Card>
            <CardHeader>
              <CardTitle>Informações da Leitura</CardTitle>
              <CardDescription>
                Preencha os dados para gerar uma leitura personalizada
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="customerName">Nome do Cliente *</Label>
                <Input
                  id="customerName"
                  placeholder="Ex: Maria Silva"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="readingType">Tipo de Leitura *</Label>
                <Select value={readingType} onValueChange={setReadingType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(READING_TYPE_LABELS).map(([key, label]) => (
                      <SelectItem key={key} value={key}>
                        {label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="question">Pergunta do Cliente *</Label>
                <Textarea
                  id="question"
                  placeholder="Ex: Como está minha vida amorosa no momento?"
                  rows={4}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="moodContext">Contexto/Humor (opcional)</Label>
                <Textarea
                  id="moodContext"
                  placeholder="Ex: Cliente está passando por um momento difícil..."
                  rows={3}
                  value={moodContext}
                  onChange={(e) => setMoodContext(e.target.value)}
                />
              </div>

              <Separator />

              <Button 
                className="w-full" 
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <>Gerando...</>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Gerar Leitura com IA
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Output */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Leitura Gerada</CardTitle>
                  <CardDescription>
                    Revise e edite conforme necessário
                  </CardDescription>
                </div>
                {generatedReading && (
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleCopy}
                  >
                    {isCopied ? (
                      <>
                        <Check className="mr-2 h-4 w-4" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-4 w-4" />
                        Copiar
                      </>
                    )}
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {generatedReading ? (
                <Textarea
                  value={generatedReading}
                  onChange={(e) => setGeneratedReading(e.target.value)}
                  rows={20}
                  className="font-mono text-sm"
                />
              ) : (
                <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed">
                  <div className="text-center text-muted-foreground">
                    <Sparkles className="mx-auto h-12 w-12 mb-4 opacity-50" />
                    <p className="text-sm">
                      Preencha as informações e clique em gerar
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {generatedReading && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Próximos Passos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-sm text-muted-foreground">
                1. Revise a leitura gerada e faça ajustes se necessário<br />
                2. Copie o texto para sua área de transferência<br />
                3. Cole no WhatsApp do cliente<br />
                4. Marque como enviada no sistema
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
