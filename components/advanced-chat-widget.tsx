"use client"

import ReactMarkdown from "react-markdown"
import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { X, Send, Mic, MicOff, Settings, Sparkles, Brain, Crown, ChevronLeft, ChevronRight } from "lucide-react"

interface Message {
  id: string
  content: string
  isUser: boolean
  timestamp: Date
}

interface AdvancedChatWidgetProps {
  isOpen: boolean
  onClose: () => void
}

const AI_MODELS = [
  { name: "GPT-4o", value: 0 },
  { name: "GPT-4 Turbo", value: 25 },
  { name: "GPT-5", value: 50 },
  { name: "Claude 3.5", value: 75 },
  { name: "Gemini Pro", value: 100 },
]

const QUERY_TEMPLATES = [
  "Explain quantum computing",
  "Write a business plan",
  "Debug my code",
  "Creative writing help",
  "Data analysis",
  "Market research",
]

const EXPERTS = [
  { name: "Tech Expert", icon: "💻", specialty: "Technology & Programming" },
  { name: "Business Guru", icon: "📊", specialty: "Strategy & Finance" },
  { name: "Creative Mind", icon: "🎨", specialty: "Design & Content" },
  { name: "Data Scientist", icon: "📈", specialty: "Analytics & ML" },
  { name: "Legal Advisor", icon: "⚖️", specialty: "Law & Compliance" },
  { name: "Health Expert", icon: "🏥", specialty: "Medical & Wellness" },
]

export default function AdvancedChatWidget({ isOpen, onClose }: AdvancedChatWidgetProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content: "Hello! I'm MARBLE AI, your advanced AI assistant. How can I help you today?",
      isUser: false,
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [modelValue, setModelValue] = useState([50]) // GPT-5 default
  const [isRecording, setIsRecording] = useState(false)
  const [selectedExpert, setSelectedExpert] = useState(0)
  const [expertSliderPosition, setExpertSliderPosition] = useState(0)

  // Advanced settings
  const [temperature, setTemperature] = useState([0.7])
  const [maxTokens, setMaxTokens] = useState([2048])
  const [enableMemory, setEnableMemory] = useState(true)
  const [enableWeb, setEnableWeb] = useState(false)

  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  const getCurrentModel = () => {
    const value = modelValue[0]
    return AI_MODELS.find((model) => Math.abs(model.value - value) <= 12.5) || AI_MODELS[2]
  }

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      isUser: true,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsLoading(true)

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: inputValue,
          model: getCurrentModel().name,
          expert: EXPERTS[selectedExpert].name,
          settings: {
            temperature: temperature[0],
            maxTokens: maxTokens[0],
            enableMemory,
            enableWeb,
          },
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const data = await response.json()

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.message,
        isUser: false,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])
      revealMessageContent(aiMessage.id, data.message);      
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: "Sorry, I encountered an error. Please try again.",
        isUser: false,
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const revealMessageContent = (id: string, fullContent: string) => {
    let currentIndex = 0;
  
    const interval = setInterval(() => {
      setMessages((prev) =>
        prev.map((message) =>
          message.id === id
            ? { ...message, content: fullContent.slice(0, currentIndex + 1) }
            : message
        )
      );
  
      currentIndex++;
  
      if (currentIndex >= fullContent.length) {
        clearInterval(interval);
      }
    }, 50); // Adjust the interval time (in milliseconds) for the reveal speed
  };
  

  const handleTemplateClick = (template: string) => {
    setInputValue(template)
    inputRef.current?.focus()
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    // Voice recording logic would go here
  }

  const slideExperts = (direction: "left" | "right") => {
    const maxPosition = Math.max(0, EXPERTS.length - 3)
    if (direction === "left") {
      setExpertSliderPosition(Math.max(0, expertSliderPosition - 1))
    } else {
      setExpertSliderPosition(Math.min(maxPosition, expertSliderPosition + 1))
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-4xl h-[90vh] flex flex-col bg-white shadow-2xl">
        <CardHeader className="flex flex-row items-center justify-between p-4 border-b bg-gradient-to-r from-blue-600 to-blue-700 text-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">MARBLE AI</h3>
              <p className="text-blue-100 text-sm">Advanced AI Assistant</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-white hover:bg-white/20"
            >
              <Settings className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose} className="text-white hover:bg-white/20">
              <X className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>

        <div className="flex flex-1 overflow-hidden">
          {/* Advanced Settings Panel */}
          {showAdvanced && (
            <div className="w-80 border-r bg-gray-50 p-4 overflow-y-auto">
              <div className="space-y-6">
                {/* PRO Badge */}
                <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-3 rounded-lg text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <Crown className="w-5 h-5" />
                    <span className="font-semibold">MARBLE PRO</span>
                  </div>
                  <p className="text-sm opacity-90">Unlock advanced features</p>
                  <Button size="sm" className="mt-2 bg-white text-orange-600 hover:bg-gray-100">
                    Upgrade Now
                  </Button>
                </div>

                {/* AI Model Selection */}
                <div>
                  <label className="text-sm font-medium mb-3 block">AI Model</label>
                  <div className="space-y-3">
                    <Slider value={modelValue} onValueChange={setModelValue} max={100} step={25} className="w-full" />
                    <div className="text-center">
                      <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                        {getCurrentModel().name}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Expert Selection */}
                <div>
                  <label className="text-sm font-medium mb-3 block">Expert Mode</label>
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => slideExperts("left")}
                        disabled={expertSliderPosition === 0}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => slideExperts("right")}
                        disabled={expertSliderPosition >= EXPERTS.length - 3}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {EXPERTS.slice(expertSliderPosition, expertSliderPosition + 3).map((expert, index) => (
                        <Button
                          key={expert.name}
                          variant={selectedExpert === expertSliderPosition + index ? "default" : "outline"}
                          className="justify-start h-auto p-3"
                          onClick={() => setSelectedExpert(expertSliderPosition + index)}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{expert.icon}</span>
                            <div className="text-left">
                              <div className="font-medium text-sm">{expert.name}</div>
                              <div className="text-xs opacity-70">{expert.specialty}</div>
                            </div>
                          </div>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Advanced Settings */}
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Temperature: {temperature[0]}</label>
                    <Slider value={temperature} onValueChange={setTemperature} max={2} min={0} step={0.1} />
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Max Tokens: {maxTokens[0]}</label>
                    <Slider value={maxTokens} onValueChange={setMaxTokens} max={4096} min={256} step={256} />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Memory</label>
                    <Switch checked={enableMemory} onCheckedChange={setEnableMemory} />
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="text-sm font-medium">Web Access</label>
                    <Switch checked={enableWeb} onCheckedChange={setEnableWeb} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Main Chat Area */}
          <CardContent className="flex-1 flex flex-col p-0">
            {/* Query Templates */}
            <div className="p-4 border-b bg-gray-50">
              <p className="text-sm font-medium mb-2">Quick Templates:</p>
              <div className="flex flex-wrap gap-2">
                {QUERY_TEMPLATES.map((template) => (
                  <Button
                    key={template}
                    variant="outline"
                    size="sm"
                    onClick={() => handleTemplateClick(template)}
                    className="text-xs"
                  >
                    {template}
                  </Button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
              {messages.map((message) => (
                <div key={message.id} className={`flex gap-3 ${message.isUser ? "justify-end" : "justify-start"}`}>
                  {!message.isUser && (
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Brain className="w-4 h-4 text-white" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] p-3 rounded-lg text-sm leading-relaxed ${
                      message.isUser ? "bg-blue-600 text-white ml-auto" : "bg-gray-100 text-gray-900"
                    }`}
                  >
                    <ReactMarkdown>{message.content}</ReactMarkdown>
                    <p className="text-xs opacity-70 mt-1">{message.timestamp.toLocaleTimeString()}</p>
                  </div>
                  {message.isUser && (
                    <div className="w-8 h-8 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-medium">U</span>
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-100 p-3 rounded-lg">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t bg-white">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={`Ask ${EXPERTS[selectedExpert].name}...`}
                    onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                    disabled={isLoading}
                    className="pr-12"
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleRecording}
                    className={`absolute right-2 top-1/2 -translate-y-1/2 ${
                      isRecording ? "text-red-500" : "text-gray-400"
                    }`}
                  >
                    {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </Button>
                </div>
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isLoading}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>

              {/* Status Bar */}
              <div className="flex items-center justify-between mt-2 text-xs text-gray-500">
                <div className="flex items-center gap-2">
                  <div
                    className={`w-2 h-2 rounded-full ${isLoading ? "bg-yellow-400 animate-pulse" : "bg-green-400"}`}
                  ></div>
                  <span>{isLoading ? "AI is thinking..." : "Ready"}</span>
                </div>
                <div className="flex items-center gap-4">
                  <span>Model: {getCurrentModel().name}</span>
                  <span>Expert: {EXPERTS[selectedExpert].name}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </div>
  )
}
