'use client'

import { ReactElement } from 'react'
import { FiAward, FiEdit, FiHeadphones } from 'react-icons/fi'

interface FeatureProps {
  title: string
  text: string
  icon: ReactElement
}

const Feature = ({ title, text, icon }: FeatureProps) => {
  return (
    <div className="flex flex-col p-5 border-2 border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[3px_3px_0px_0px_var(--border-strong)] transition-all duration-200 hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_var(--border-strong)]">
      <div className="w-12 h-12 flex items-center justify-center bg-[var(--bg-elevated)] border-2 border-[var(--border-subtle)] mb-3">
        {icon}
      </div>
      <h3 className="font-bold text-base text-[var(--text-primary)]">{title}</h3>
      <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">{text}</p>
    </div>
  )
}

export default function Features() {
  return (
    <div className="p-2">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Feature
          icon={<FiHeadphones className="w-6 h-6 text-[var(--rating-star)]" />}
          title={'Os melhores avaliados'}
          text={'Descubra os álbuns que estão recebendo as maiores classificações.'}
        />
        <Feature
          icon={<FiEdit className="w-6 h-6 text-[var(--rating-star)]" />}
          title={'Reviews'}
          text={'Compartilhe sua opinião sobre o seu álbum favorito.'}
        />
        <Feature
          icon={<FiAward className="w-6 h-6 text-[var(--rating-star)]" />}
          title={'Tracklist personalizada'}
          text={'Dê um toque pessoal à sua música reorganizando as faixas dos álbuns como preferir.'}
        />
      </div>
    </div>
  )
}
