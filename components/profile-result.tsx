"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import type { Profile } from "@/types/quiz"
import { Instagram, Copy, Share2, Check } from "lucide-react"

interface ProfileResultProps {
  profile: Profile | undefined
  onReset: () => void
}

export function ProfileResult({ profile, onReset }: ProfileResultProps) {
  const [copied, setCopied] = useState(false)

  if (!profile) {
    return (
      <Card className="w-full max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>Resultado não encontrado</CardTitle>
          <CardDescription>Ocorreu um erro ao calcular seu perfil</CardDescription>
        </CardHeader>
        <CardFooter>
          <Button onClick={onReset}>Tentar novamente</Button>
        </CardFooter>
      </Card>
    )
  }

  // Instagram username para o CTA
  const instagramUsername = "dani_zairo"
  const instagramUrl = `https://instagram.com/${instagramUsername}`

  // URL do quiz para compartilhamento
  const quizUrl = typeof window !== "undefined" ? window.location.href : ""

  // Texto para compartilhamento
  const shareText = `Descobri que meu perfil de tatuagem é: ${profile.name} - ${profile.tagline}. Faça o teste você também: ${quizUrl}`

  const copyToClipboard = () => {
    navigator.clipboard.writeText(shareText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="container max-w-3xl mx-auto py-10 px-4">
      <Card className="w-full">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold">{profile.name}</CardTitle>
          <CardDescription>{profile.tagline}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="p-4 bg-muted rounded-lg">
            <h3 className="font-semibold mb-2">Sua motivação</h3>
            <p>{profile.motivation}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Estilo de tatuagem</h3>
            <p>{profile.tattooStyle}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Localizações comuns</h3>
            <p>{profile.locations}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Função simbólica</h3>
            <p>{profile.symbolicFunction}</p>
          </div>

          {profile.extraInfo && (
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Características adicionais</h3>
              <p>{profile.extraInfo}</p>
            </div>
          )}

          {/* Análise detalhada das teorias */}
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-bold">Análise de conclusão do seu perfil</h3>
              <p className="text-sm text-muted-foreground">
                Veja como cada teoria que fundamenta este quiz explica o seu resultado
              </p>
            </div>
            <div className="space-y-3">
              {profile.theoryAnalysis.map((item) => (
                <div key={item.theory} className="p-4 border rounded-lg bg-muted/40">
                  <h4 className="font-semibold mb-1 text-pink-600">{item.theory}</h4>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.analysis}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Compartilhar resultado */}
          <div className="mt-6 p-4 border rounded-lg">
            <h3 className="font-semibold mb-3 text-center">Compartilhe seu resultado</h3>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline" className="flex items-center gap-2" onClick={copyToClipboard}>
                {copied ? <Check size={18} /> : <Copy size={18} />}
                {copied ? "Copiado!" : "Copiar resultado"}
              </Button>
              <Button
                variant="outline"
                className="flex items-center gap-2"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: "Meu perfil de tatuagem",
                      text: shareText,
                      url: quizUrl,
                    })
                  } else {
                    copyToClipboard()
                  }
                }}
              >
                <Share2 size={18} />
                Compartilhar
              </Button>
            </div>
          </div>

          {/* CTA para Instagram */}
          <div className="mt-8 flex flex-col items-center space-y-4 p-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg text-white">
            <h3 className="text-xl font-bold">Para mais orientações o Tatuador Dani Zairo está a sua disposição.</h3>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-pink-600 hover:bg-gray-100 px-6 py-3 rounded-full font-medium transition-colors"
            >
              <Instagram size={20} />@{instagramUsername}
            </a>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center pt-6">
          <Button onClick={onReset}>Fazer o teste novamente</Button>
        </CardFooter>
      </Card>
    </div>
  )
}
