// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Button } from 'ui/core/button'
import { Card, CardContent, CardFooter, CardHeader } from 'ui/core/card'
import { Input } from 'ui/inputs/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from 'ui/interactive/tabs'

export default {
  title: 'Interactive/Tabs',
  component: Tabs,
  subcomponents: { TabsContent, TabsList, TabsTrigger },
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}

export const TabsDemo = {
  render: (_) => (
    <Tabs defaultValue="account" className="w-[400px]">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
      </TabsList>
      <TabsContent value="account">
        <Card>
          <CardHeader title="Account" description="Make changes to your account here. Click save when you're done." />
          <CardContent className="flex flex-col gap-y-2">
            <Input id="name" label="Name" defaultValue="Ramesh Gupta" />
            <Input label="Username" id="username" defaultValue="@rameshk" />
          </CardContent>
          <CardFooter>
            <Button>Save changes</Button>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="password">
        <Card>
          <CardHeader title="Password" description="Change your password here. After saving, you'll be logged out." />

          <CardContent className="flex flex-col gap-y-2">
            <Input id="current" label="Current password" type="password" />
            <Input id="new" label="New password" type="password" />
          </CardContent>
          <CardFooter>
            <Button>Save password</Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  ),
  args: {},
}
