import type { PortfolioImage }   from './props.js'
import type { SpecialistDetail } from './props.js'

import { useState }              from 'react'
import { useIntl }               from 'react-intl'
import React                     from 'react'

import { useChat }               from '@ui/chat'

import { SpecialistsDetail }     from './view.js'

const SpecialistsDetailFragment = (data: SpecialistDetail) => {
  const intl = useIntl()
  const [visible, setVisible] = useState(false)
  const [name, setName] = useState('')
  const [images, setImages] = useState<Array<PortfolioImage>>([])
  const { openChat } = useChat('chat')

  const openGallery = (activeImages: Array<PortfolioImage>, activeName: string) => {
    setImages(activeImages)
    setName(activeName)
    setVisible(true)
  }

  return (
    <SpecialistsDetail
      intl={intl}
      {...data}
      visible={visible}
      name={name}
      images={images}
      openGallery={openGallery}
      closeGallery={() => {
        setVisible(false)
      }}
      onContact={openChat}
    />
  )
}

export default SpecialistsDetailFragment
