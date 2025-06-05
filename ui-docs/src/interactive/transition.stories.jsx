// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { useState } from 'react'
import { Button } from 'ui/basic/button'
import { Transition } from 'ui/interactive/transition'

export default {
  title: 'Interactive/Transition',
  component: Transition,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const TransitionDemo = {
  render: (_) => {
    const [isShowing, setIsShowing] = useState(true)

    return (
      <div className="mt-8 flex flex-col items-center">
        <div className="size-[6.25rem]">
          <Transition
            show={isShowing}
            duration={300}
            leaveTo="rotate-[-120deg] scale-50 opacity-0"
            className="relative transition ease-in-out">
            <div className="size-[6.25rem] rounded-xl bg-white shadow-lg" />
          </Transition>
        </div>

        <Button
          onClick={() => {
            setIsShowing(false)
            setTimeout(() => setIsShowing(true), 500)
          }}
          className="mt-10">
          Click to transition
        </Button>
      </div>
    )
  },
  args: {},
}
