// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { UseFormReturn } from 'core/form'
import { CardContent, SectionCard } from 'ui/core/card'
import { Label } from 'ui/inputs/label'
import { Select } from 'ui/inputs/select'
import { Switch } from 'ui/inputs/switch'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'ui/interactive/accordion'
import { DBFormValues } from './constants'

interface MaintenanceSettingsCardProps {
  formMethods: UseFormReturn<DBFormValues>
  readOnly: boolean
}

export function MaintenanceSettingsCard({ readOnly }: MaintenanceSettingsCardProps) {
  return (
    <SectionCard title="Maintenance Settings" description="Configure backup and maintenance windows">
      <CardContent className="space-y-6 pt-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Select<DBFormValues>
            name="backupWindow"
            label="Backup Window (UTC)"
            placeholder="Select backup window"
            disabled={readOnly}
            options={[
              { value: '00:00-01:00', label: '00:00-01:00' },
              { value: '01:00-02:00', label: '01:00-02:00' },
              { value: '02:00-03:00', label: '02:00-03:00' },
              { value: '03:00-04:00', label: '03:00-04:00' },
              { value: '04:00-05:00', label: '04:00-05:00' },
              { value: '05:00-06:00', label: '05:00-06:00' },
            ]}
          />

          <Select<DBFormValues>
            name="maintenanceWindow"
            label="Maintenance Window (UTC)"
            placeholder="Select maintenance window"
            options={[
              { value: '00:00-01:00', label: '00:00-01:00' },
              { value: '01:00-02:00', label: '01:00-02:00' },
              { value: '02:00-03:00', label: '02:00-03:00' },
              { value: '03:00-04:00', label: '03:00-04:00' },
              { value: '04:00-05:00', label: '04:00-05:00' },
              { value: '05:00-06:00', label: '05:00-06:00' },
            ]}
          />
        </div>

        <div className="space-y-2 pt-4">
          <Accordion className="w-full">
            <AccordionItem id="advanced-settings">
              <AccordionTrigger>Advanced Maintenance Settings</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-4 pt-2">
                  <div className="flex items-center space-x-2">
                    <Switch id="autoMinorVersionUpgrade" defaultChecked={true} disabled={readOnly} />
                    <Label htmlFor="autoMinorVersionUpgrade">Auto Minor Version Upgrade</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="deleteAutomatedBackups" defaultChecked={true} disabled={readOnly} />
                    <Label htmlFor="deleteAutomatedBackups">Delete Automated Backups with Instance</Label>
                  </div>

                  <Select<DBFormValues>
                    name="backupRetention"
                    label="Backup Retention Period (days)"
                    placeholder="Select retention period"
                    disabled={readOnly}
                    options={[
                      { value: '1', label: '1 day' },
                      { value: '7', label: '7 days' },
                      { value: '14', label: '14 days' },
                      { value: '30', label: '30 days' },
                      { value: '60', label: '60 days' },
                      { value: '90', label: '90 days' },
                    ]}
                  />
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </CardContent>
    </SectionCard>
  )
}
