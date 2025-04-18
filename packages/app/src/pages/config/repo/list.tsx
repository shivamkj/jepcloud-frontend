// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { Form, schema, useForm } from 'core/form'
import { wait } from 'core/utils'
import { RrShieldCheck } from 'icons/rr/fi-rr-shield-check'
import { RrUserKey } from 'icons/rr/fi-rr-user-key'
import { useState } from 'react'
import { Button } from 'ui/core/button'
import { SectionCard } from 'ui/core/card'
import { DependentField } from 'ui/inputs/dependent-field'
import { Input } from 'ui/inputs/input'
import { Label } from 'ui/inputs/label'
import { RadioBtn, RadioGroup } from 'ui/inputs/radio'
import { Textarea } from 'ui/inputs/text-area'
import { Dialog, DialogContent, DialogTrigger } from 'ui/interactive/dialog'
import { RepoCard } from './repo-card'

const enum RepoAccess {
  public = 0,
  private = 1,
}

const enum RepoAuth {
  ssh = 0,
  passwd = 1,
}

interface Repo {
  access: RepoAccess
  url: string
  name: string
  auth: RepoAuth
  userName: string
  password: string
  sshKey: string
}

export default function RepoList() {
  const [isOpen, setOpen] = useState(false)
  const [isLoading, setLoading] = useState(false)

  const formHook = useForm<Repo>({ shouldUnregister: true })
  const register = formHook.register

  async function onSubmit(data: Repo) {
    console.log('submitted', JSON.stringify(data))
    setLoading(true)
    // Simulate an async operation
    await wait(500)
    setLoading(false)
    setOpen(false)
    alert('Form Submitted: ' + JSON.stringify(data, null, 2))
  }

  return (
    <>
      <div className="foreground shadow-card mb-8 flex items-center justify-between rounded-lg p-4">
        <h1 className="text-lg">Repositories</h1>

        <Dialog open={isOpen} setOpen={setOpen}>
          <DialogTrigger asChild>
            <Button>Add</Button>
          </DialogTrigger>
          <DialogContent center>
            <SectionCard title="New Repository" sectionClass="mx-auto max-w-3xl">
              <Form hooks={formHook} schema={schema.object({})} handleSubmit={onSubmit} className="flex flex-col">
                <RadioGroup className="mb-4 grid grid-cols-2 gap-2">
                  <RadioBtn value={RepoAccess.public} label="Public" {...register('access')} />
                  <RadioBtn value={RepoAccess.private} label="Private" {...register('access')} />
                </RadioGroup>

                <div className="mb-4 grid grid-cols-3 gap-2">
                  <Input label="Git Repo URL" {...register('url')} wrapClass="col-span-2" />
                  <Input label="Repo Name" {...register('name')} />
                </div>

                <DependentField<Repo>
                  watch={[['access'], (access) => access == RepoAccess.private]}
                  fieldNames={['auth']}
                  render={() => (
                    <>
                      <Label className="mb-2 block">Authentication</Label>
                      <RadioGroup className="mb-4 grid h-20 grid-cols-2 gap-2">
                        <RadioBtn
                          value={RepoAuth.ssh}
                          label="SSH Key"
                          icon={<RrShieldCheck className="size-10 text-gray-600" />}
                          {...register('auth')}
                        />
                        <RadioBtn
                          value={RepoAuth.passwd}
                          label="Username & Password"
                          icon={<RrUserKey className="size-10 text-gray-600" />}
                          {...register('auth')}
                        />
                      </RadioGroup>
                    </>
                  )}
                />

                <DependentField<Repo>
                  watch={[['access', 'auth'], (access, auth) => access == RepoAccess.private && auth == RepoAuth.ssh]}
                  fieldNames={['sshKey']}
                  render={() => <Textarea label="Private SSH Key" className="h-36" {...register('sshKey')} />}
                />

                <DependentField<Repo>
                  watch={[
                    ['access', 'auth'],
                    (access, auth) => access == RepoAccess.private && auth == RepoAuth.passwd,
                  ]}
                  fieldNames={['userName', 'password']}
                  render={() => (
                    <>
                      <Input label="Username" className="mb-1" {...register('userName')} />
                      <Input label="Password" {...register('password')} />
                    </>
                  )}
                />

                <Button loading={isLoading} type="submit" className="mt-4">
                  Save
                </Button>
              </Form>
            </SectionCard>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <RepoCard />
        <RepoCard />
        <RepoCard />
        <RepoCard />
        <RepoCard />
        <RepoCard />
        <RepoCard />
      </div>
    </>
  )
}
