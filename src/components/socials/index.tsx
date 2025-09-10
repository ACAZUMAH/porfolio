import React from 'react'
import { socialMediaLinks } from './links'

export const Socials: React.FC = () => {
  return (
    <div className='app__social'>
        {socialMediaLinks.map((Item, i) => (
            <div key={i}>
                <Item.Icon />
            </div>
        ))}
    </div>
  )
}
