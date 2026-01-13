
import React from 'react';
import { Shield, Users, Eye, Cpu, Wifi, Smartphone, PhoneCall } from 'lucide-react';
import { City, Plan, ValueItem } from './types';

export const PLANS_DATA: Record<City, Plan[]> = {
  [City.JAIBA]: [
    {
      id: 'j-500',
      name: 'Plano Essencial',
      speed: '500 Mega',
      price: '89,99',
      tag: 'FAMÍLIA',
      features: ['Wi-Fi 6 incluso', 'Ideal para streaming HD', 'Instalação grátis'],
    },
    {
      id: 'j-800',
      name: 'Plano Turbo',
      speed: '800 Mega',
      price: '99,99',
      tag: 'GAMER',
      recommended: true,
      features: ['Wi-Fi 6 Dual Band', 'Baixa latência para games', 'Prioridade no suporte'],
    },
    {
      id: 'j-1000',
      name: 'Plano Hyper',
      speed: '1000 Mega',
      price: '119,99',
      tag: 'FIBRA',
      features: ['Tecnologia 100% Fibra', 'Múltiplos dispositivos 4K', 'App PROX Premium'],
    }
  ],
  [City.VERDELANDIA]: [
    {
      id: 'v-300',
      name: 'Plano Light',
      speed: '300 Mega',
      price: '89,99',
      tag: 'FAMÍLIA',
      features: ['Fibra ótica estável', 'Redes Sociais e Vídeos', 'Wi-Fi de alta performance'],
    },
    {
      id: 'v-600',
      name: 'Plano Avançado',
      speed: '600 Mega',
      price: '99,99',
      tag: 'FIBRA',
      recommended: true,
      features: ['Conexão para Home Office', 'Download ultrarrápido', 'Wi-Fi 6 incluso'],
    },
    {
      id: 'v-1000',
      name: 'Plano Max',
      speed: '1000 Mega',
      price: '119,99',
      tag: 'FIBRA',
      features: ['Velocidade máxima', 'Ideal para empresas e gamers', 'Suporte 24h VIP'],
    }
  ]
};

export const VALUES: ValueItem[] = [
  {
    icon: <Shield className="w-8 h-8 text-emerald-500" />,
    title: "Compromisso",
    description: "Transparência total em cada megabyte entregue."
  },
  {
    icon: <Users className="w-8 h-8 text-emerald-500" />,
    title: "Foco Humano",
    description: "Atendimento local por pessoas que conhecem você."
  },
  {
    icon: <Eye className="w-8 h-8 text-emerald-500" />,
    title: "Visão",
    description: "Inovação constante para levar o futuro até você."
  }
];

export const OTHER_SERVICES = [
  {
    icon: <PhoneCall className="w-10 h-10 text-emerald-500" />,
    title: "PABX Digital & Fixo",
    description: "Comunicação empresarial sem fios com suporte especializado 24h."
  },
  {
    icon: <Smartphone className="w-10 h-10 text-emerald-500" />,
    title: "App PROX",
    description: "Gerencie faturas, boletos e monitore seu sinal em tempo real."
  },
  {
    icon: <Cpu className="w-10 h-10 text-emerald-500" />,
    title: "Wi-Fi 6 de Última Geração",
    description: "A tecnologia mais moderna do mundo dentro da sua casa."
  }
];
