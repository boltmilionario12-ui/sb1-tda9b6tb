import React from 'react';
import { 
  Star, 
  Gift, 
  BookOpen, 
  TrendingUp, 
  Heart, 
  CheckCircle, 
  Award, 
  Users,
  Clock,
  DollarSign,
  Package,
  MessageCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fef2d5] to-[#fff4d6]">
      {/* Hero Section */}
      <section className="relative px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-2xl shadow-xl overflow-hidden">
              <img 
                src="https://i.ibb.co/23c6zXWJ/Logotipo-simples-confeitaria-brigadeiros-rosa-e-bord.png" 
                alt="Logo Confeitaria Brigadeiros" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-[#5a2126] mb-6 leading-tight">
            Transforme Paixão em Lucro com os 
            <span className="text-[#f5917a]"> Melhores Brigadeiros Gourmet</span> do Brasil!
          </h1>
          
          <p className="text-xl md:text-2xl text-[#5a2126] opacity-80 mb-10 max-w-3xl mx-auto leading-relaxed">
            Aprenda receitas exclusivas e comece hoje mesmo seu negócio lucrativo de brigadeiros.
          </p>
          
          <button className="bg-green-500 hover:bg-green-600 text-white text-xl font-bold py-4 px-12 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300">
            Quero Começar Agora
            <ArrowRight className="inline-block w-6 h-6 ml-2" />
          </button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-[#fef2d5] to-[#fff4d6] shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#5a2126] rounded-full flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-[#f5917a]" />
              </div>
              <h3 className="text-2xl font-bold text-[#5a2126] mb-4">+15 Receitas Gourmet Exclusivas</h3>
              <p className="text-[#5a2126] opacity-80">Receitas testadas e aprovadas pelos melhores confeiteiros</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-[#fef2d5] to-[#fff4d6] shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#5a2126] rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-[#f5917a]" />
              </div>
              <h3 className="text-2xl font-bold text-[#5a2126] mb-4">Guia Completo de Precificação</h3>
              <p className="text-[#5a2126] opacity-80">Aprenda a precificar corretamente e maximizar seus lucros</p>
            </div>
            
            <div className="text-center p-8 rounded-2xl bg-gradient-to-b from-[#fef2d5] to-[#fff4d6] shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#5a2126] rounded-full flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-[#f5917a]" />
              </div>
              <h3 className="text-2xl font-bold text-[#5a2126] mb-4">Transforme Doce em Lucro</h3>
              <p className="text-[#5a2126] opacity-80">Comece a faturar em poucos dias com nossas estratégias</p>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <div className="inline-flex items-center bg-green-500 text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl border-4 border-green-600 transform hover:scale-105 transition-all duration-300">
              <Award className="w-5 h-5 mr-2" />
              <span className="font-semibold">Garantia de 7 dias ou seu dinheiro de volta</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-[#fef2d5] to-[#fff4d6]">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#5a2126] mb-4">Veja o Que Nossos Alunos Estão Conquistando</h2>
          <p className="text-xl text-[#5a2126] opacity-80 mb-12">Pessoas reais, resultados reais</p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <img 
                src="https://i.ibb.co/HD16tgvJ/brigadeiro-gourmet-ferrero-rocher-2.jpg" 
                alt="Brigadeiros de Nutella Premium" 
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="text-[#5a2126] font-semibold">Brigadeiros de Nutella Premium</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <img 
                src="https://i.ibb.co/7J8jKs9d/Brigadeiro-de-pistache.jpg" 
                alt="Brigadeiros de Pistache" 
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="text-[#5a2126] font-semibold">Brigadeiros de Pistache</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <img 
                src="https://i.ibb.co/W4LjNsP9/Brigadeiro-de-churros.jpg" 
                alt="Brigadeiros de Churros" 
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <p className="text-[#5a2126] font-semibold">Brigadeiros de Churros</p>
            </div>
          </div>
          
          <div className="flex justify-center mb-8">
            {[1,2,3,4,5].map((star) => (
              <Star key={star} className="w-8 h-8 text-[#f5917a] fill-current" />
            ))}
          </div>
          <p className="text-lg text-[#5a2126] italic">
            "Com as receitas da Pamela Almeida, consegui duplicar minha renda em apenas 2 meses!"
          </p>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#5a2126] text-center mb-12">O Que Você Vai Aprender</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-gradient-to-br from-[#fef2d5] to-[#fff4d6] p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-[#5a2126] mb-6">Receitas Gourmet Exclusivas</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Brigadeiro de Nutella Premium
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Brigadeiro de Pistache
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Brigadeiro de Damasco
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Brigadeiro de Churros
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  E muito mais!
                </li>
              </ul>
            </div>
            
            <div className="bg-gradient-to-br from-[#fef2d5] to-[#fff4d6] p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-[#5a2126] mb-6">Bônus Exclusivos</h3>
              <ul className="space-y-3">
                <li className="flex items-center text-[#5a2126]">
                  <Gift className="w-5 h-5 text-[#f5917a] mr-3" />
                  Checklist para iniciar hoje
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <Package className="w-5 h-5 text-[#f5917a] mr-3" />
                  Guia de embalagens profissionais
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <TrendingUp className="w-5 h-5 text-[#f5917a] mr-3" />
                  Guia de precificação profissionais
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-16 px-4 bg-[#5a2126]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-12">Para Quem é Este eBook</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#f5917a] rounded-full flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Quer Ganhar Renda Extra</h3>
              <p className="text-white opacity-80">Perfeito para quem quer uma fonte de renda adicional trabalhando de casa</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#f5917a] rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Ama Confeitaria</h3>
              <p className="text-white opacity-80">Para quem tem paixão por doces e quer se profissionalizar na área</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-[#f5917a] rounded-full flex items-center justify-center">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Quer um Negócio Lucrativo</h3>
              <p className="text-white opacity-80">Ideal para transformar sua paixão por doces em um negócio rentável</p>
            </div>
          </div>
        </div>
      </section>

      {/* Emotional Call Section */}
      <section className="py-16 px-4 bg-gradient-to-b from-[#fff4d6] to-[#fef2d5]">
        <div className="max-w-4xl mx-auto text-center">
          <div className="w-48 h-48 mx-auto mb-8 rounded-full shadow-2xl overflow-hidden">
            <img 
              src="https://i.ibb.co/23c6zXWJ/Logotipo-simples-confeitaria-brigadeiros-rosa-e-bord.png" 
              alt="Logo Confeitaria Brigadeiros" 
              className="w-full h-full object-cover"
            />
          </div>
          
          <h2 className="text-4xl font-bold text-[#5a2126] mb-6">
            A Confeitaria Que Toca o Coração
          </h2>
          
          <p className="text-2xl text-[#5a2126] italic font-light leading-relaxed">
            "Cada receita é uma lembrança doce que pode mudar sua vida financeira."
          </p>
          
          <p className="text-lg text-[#5a2126] opacity-80 mt-8 max-w-2xl mx-auto">
            Não é apenas sobre fazer brigadeiros. É sobre criar momentos especiais, 
            despertar sorrisos e construir um futuro próspero fazendo o que você ama.
          </p>
        </div>
      </section>

      {/* Offer and Bonuses Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-[#fef2d5] to-[#fff4d6] p-12 rounded-3xl shadow-2xl text-center border-4 border-[#f5917a]">
            <h2 className="text-4xl font-bold text-[#5a2126] mb-8">Oferta Especial por Tempo Limitado</h2>
            
            <div className="text-center mb-8">
              <span className="text-6xl font-bold text-[#f5917a]">R$ 47</span>
              <span className="text-2xl text-[#5a2126] opacity-60 line-through ml-4">R$ 197</span>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-lg text-center mb-8">
              <h3 className="text-xl font-bold text-[#5a2126] mb-4">Você Recebe:</h3>
              <ul className="text-left space-y-2 max-w-md mx-auto">
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  eBook com +15 receitas exclusivas
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Guia completo de precificação
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Checklist para começar hoje
                </li>
                <li className="flex items-center text-[#5a2126]">
                  <CheckCircle className="w-5 h-5 text-[#f5917a] mr-3" />
                  Guia de embalagens premium
                </li>
              </ul>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="w-32 h-32 mx-auto mb-4 bg-gray-400 rounded-full flex items-center justify-center">
                  <Clock className="w-16 h-16 text-gray-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-600 mb-4">Antes do eBook</h3>
                <ul className="text-left space-y-2 text-gray-600">
                  <li>• Fazendo doces apenas como hobby</li>
                  <li>• Sem conhecimento de precificação</li>
                  <li>• Receitas básicas e comuns</li>
                  <li>• Sem conhecimento sobre tipo correto de embalagens</li>
                </ul>
              </div>
              
              <div className="bg-white p-8 rounded-2xl shadow-lg border-4 border-[#f5917a]">
                <div className="w-32 h-32 mx-auto mb-4 bg-[#f5917a] rounded-full flex items-center justify-center">
                  <TrendingUp className="w-16 h-16 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#5a2126] mb-4">Depois do eBook</h3>
                <ul className="text-left space-y-2 text-[#5a2126]">
                  <li>• Negócio lucrativo funcionando</li>
                  <li>• Precificação profissional</li>
                  <li>• Receitas gourmet exclusivas</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-[#5a2126] text-center mb-12">O Que Nossos Alunos Dizem</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-[#fef2d5] to-[#fff4d6] p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-[#f5917a] fill-current" />
                ))}
              </div>
              <p className="text-[#5a2126] mb-4 italic">
                "Em 30 dias já estava faturando mais de R$ 1.000 por mês! As receitas são incríveis."
              </p>
              <p className="text-[#5a2126] font-bold">- Maria Silva</p>
            </div>
            
            <div className="bg-gradient-to-br from-[#fef2d5] to-[#fff4d6] p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-[#f5917a] fill-current" />
                ))}
              </div>
              <p className="text-[#5a2126] mb-4 italic">
                "Vou conseguir em breve sair do emprego e viver da confeitaria. Gratidão eterna!"
              </p>
              <p className="text-[#5a2126] font-bold">- Ana Costa</p>
            </div>
            
            <div className="bg-gradient-to-br from-[#fef2d5] to-[#fff4d6] p-8 rounded-2xl shadow-lg">
              <div className="flex mb-4">
                {[1,2,3,4,5].map((star) => (
                  <Star key={star} className="w-5 h-5 text-[#f5917a] fill-current" />
                ))}
              </div>
              <p className="text-[#5a2126] mb-4 italic">
                "As receitas são um diferencial. Meus clientes sempre voltam!"
              </p>
              <p className="text-[#5a2126] font-bold">- João Santos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-[#f5917a]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-8">
            Não Espere Mais!
          </h2>
          <p className="text-2xl text-white mb-12 opacity-90">
            Comece hoje seu negócio doce e lucrativo.
          </p>
          
          <button className="bg-green-500 hover:bg-green-600 text-white text-2xl font-bold py-6 px-16 rounded-full shadow-2xl transform hover:scale-105 transition-all duration-300 mb-8">
            Quero Meu eBook Agora
            <ArrowRight className="inline-block w-6 h-6 ml-2" />
          </button>
          
          <div className="flex justify-center items-center space-x-6 text-white">
            <div className="flex items-center">
              <Award className="w-6 h-6 mr-2" />
              <span>Garantia 7 dias</span>
            </div>
            <div className="flex items-center">
              <Users className="w-6 h-6 mr-2" />
              <span>+250 alunos</span>
            </div>
            <div className="flex items-center">
              <CheckCircle className="w-6 h-6 mr-2" />
              <span>Acesso vitalício</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-[#5a2126] text-white text-center">
        <p className="opacity-80">
          © 2024 Brigadeiros Gourmet - Todos os direitos reservados
        </p>
        <div className="flex justify-center space-x-6 mt-4">
          <a href="https://www.instagram.com/ebenezerconfeitaria/" target="_blank" rel="noopener noreferrer" className="text-[#f5917a] hover:text-white transition-colors">Instagram</a>
          <a href="https://www.facebook.com/ebenezerdocesgourmet" target="_blank" rel="noopener noreferrer" className="text-[#f5917a] hover:text-white transition-colors">Facebook</a>
          <a href="https://l.instagram.com/?u=https%3A%2F%2Fapi.whatsapp.com%2Fsend%3Fphone%3D5511956405501%26fbclid%3DPAZXh0bgNhZW0CMTEAAafuO0XUhN0ALlpt-gS86u5IhBkQ3i8GXNrsDe0ZIoy7P-oK6kRnORqS2g_nSw_aem_jqv2TtJHbmbftXaYI7LMLg&e=AT2nQ89qfJOFpXD2SXsYqi5Db9YYXcDCgjpMvgeYgzxC56dwYcwShNy407F3IbC4V3v8-FhpiqXyeTPhpCpMgSLN5Lou2fLL-uTxjYesSNBBfVr0QdpGSg" target="_blank" rel="noopener noreferrer" className="text-[#f5917a] hover:text-white transition-colors">Suporte</a>
        </div>
      </footer>
    </div>
  );
}

export default App;