
import { Module } from './types';

export const COURSE_MODULES: Module[] = [
  {
    id: 'Módulo 1',
    title: 'Fundamentos e Mentalidade',
    lessons: [
      {
        id: 'l1',
        title: 'Como começar a fazer velas para vender',
        youtubeId: 'FpL7D_iGq7g',
        duration: '10:42',
        description: 'Dona Flor compartilha os segredos do mercado e como você pode transformar um hobby em um negócio próspero.',
        thumbnail: 'https://images.unsplash.com/photo-1596430800100-33633649568b?q=80&w=400',
        isCompleted: false,
        resource: {
          title: "Guia: Mentalidade Empreendedora",
          type: "PDF",
          content: "### Transforme Aromas em Renda\n\nProduzir velas artesanais de alta qualidade é o primeiro passo para construir um negócio lucrativo do zero. A organização é fundamental para garantir um processo eficiente e seguro.\n\n### Estratégias de Escala\n\n**Fase 1: Validação** (Mês 1-2)\nFoco em 20-30 velas/semana. Teste de fragrâncias e feedback real.\n\n**Fase 2: Crescimento** (Mês 3-6)\nAumento para 50-80 velas/semana. Início da presença digital forte.\n\n**Fase 3: Expansão** (Mês 7-12)\nProdução em larga escala, parcerias com lojas e automação de processos."
        }
      },
      {
        id: 'l2',
        title: 'Lista de materiais essenciais',
        youtubeId: 'pT6r67-G_28',
        duration: '15:20',
        description: 'Não gaste dinheiro à toa! Conheça os equipamentos e ingredientes básicos para começar com pé direito.',
        thumbnail: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=400',
        isCompleted: false,
        resource: {
          title: "Checklist de Insumos",
          type: "PDF",
          content: "### O que Comprar Primeiro\n\n**Cera (1kg):** Ideal para os primeiros testes (6 a 10 velas).\n**Essências (5 tipos):** Explore perfis olfativos diferentes.\n**Pavios (100 un):** Garanta estoque para testes de queima.\n**Potes (20-30 un):** Escolha modelos versáteis.\n\n### Onde Encontrar\nRecomendamos Lojas Especializadas para garantir o 'hot throw' (perfume) ideal. Evite essências de baixa qualidade que podem ser tóxicas ou não exalar."
        }
      }
    ]
  },
  {
    id: 'Módulo 2',
    title: 'Dominando a Matéria-Prima',
    lessons: [
      {
        id: 'l3',
        title: 'Cera para velas: Guia de tipos',
        youtubeId: 'A0S-mK8E-Yk',
        duration: '12:15',
        description: 'Entenda as diferenças entre cera vegetal, parafina e blends para escolher a melhor para sua marca.',
        thumbnail: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?q=80&w=400',
        isCompleted: false,
        resource: {
          title: "Guia Técnico: Ceras",
          type: "PDF",
          content: "### Tipos de Cera\n\n**Parafina 140/145:** Econômica e excelente para iniciantes. Ótima aceitação de cores.\n**Cera de Soja:** Ecológica, queima lenta e luxuosa.\n**Blends (70/30):** O equilíbrio perfeito entre custo, estética e performance olfativa."
        }
      },
      {
        id: 'l4',
        title: 'Segredos das Essências e Pavios',
        youtubeId: 'pBpEac4T6lC', // Exemplo baseado na playlist
        duration: '14:50',
        description: 'Como escolher a fragrância certa e o pavio que não faz fumaça.',
        thumbnail: 'https://images.unsplash.com/photo-1605651260444-ba90793685e6?q=80&w=400',
        isCompleted: false
      }
    ]
  },
  {
    id: 'Módulo 3',
    title: 'Mão na Massa: Fabricação',
    lessons: [
      {
        id: 'l5',
        title: 'Preparação do ambiente e segurança',
        youtubeId: 'mN1_2THgHa4',
        duration: '09:30',
        description: 'Organize seu atelier para produzir com eficiência e total segurança.',
        thumbnail: 'https://images.unsplash.com/photo-1595111102102-f94d9f0f959c?q=80&w=400',
        isCompleted: false
      },
      {
        id: 'l6',
        title: 'Vela no pote passo a passo',
        youtubeId: 'W1Y-Hk_C6e0',
        duration: '18:10',
        description: 'Aula prática completa: do derretimento da cera ao acabamento final impecável.',
        thumbnail: 'https://images.unsplash.com/photo-1594911771146-56027376c723?q=80&w=400',
        isCompleted: false,
        resource: {
          title: "Manual Prático de Fabricação",
          type: "PDF",
          content: "### Passo a Passo Pro\n\n1. **Derretimento:** Banho-maria (70-80°C).\n2. **Aromatização:** Adicione a essência aos 65-70°C e misture por 2 min.\n3. **Pavio:** Centralize com suporte metálico ou adesivo.\n4. **Cura:** 24h a 48h em local fresco e sem luz direta."
        }
      }
    ]
  },
  {
    id: 'Módulo 4',
    title: 'Marketing e Vendas',
    lessons: [
      {
        id: 'l7',
        title: 'Como tirar fotos que vendem',
        youtubeId: '2THgHa4C79Y',
        duration: '16:40',
        description: 'Técnicas de iluminação e cenários simples para valorizar suas velas nas redes sociais.',
        thumbnail: 'https://images.unsplash.com/photo-1513519245088-0e12902e35ca?q=80&w=400',
        isCompleted: false,
        resource: {
          title: "Guia de Fotografia e Redes",
          type: "PDF",
          content: "### Fotos que Encantam\n\n**Luz Natural:** Sempre a melhor opção. Use a 'Golden Hour'.\n**Fundo Neutro:** Destaque o produto, não a bagunça.\n**Instagram:** Use o poder dos Reels para mostrar o 'unboxing' e o processo de criação."
        }
      },
      {
        id: 'l8',
        title: 'Precificação e Lucro Real',
        youtubeId: 'k1p3-S9_xJk',
        duration: '22:15',
        description: 'Aprenda a regra de 3x e como calcular cada centavo para nunca ter prejuízo.',
        thumbnail: 'https://images.unsplash.com/photo-1454165833267-028cc2402f9e?q=80&w=400',
        isCompleted: false,
        resource: {
          title: "Planilha de Custos Básica",
          type: "PDF",
          content: "### Cálculo de Sucesso\n\nCusto Insumos + Mão de Obra + Embalagem = Custo Total.\n\n**Preço de Venda = Custo Total x 3**\n\nIsso garante margem para impostos, reinvestimento e seu lucro pessoal."
        }
      }
    ]
  }
];

export const APP_THEME = {
  primary: '#fbbf24',
  secondary: '#b45309',
  accent: '#7c3aed',
  success: '#10b981',
  background: '#050505',
  surface: '#111111',
};
