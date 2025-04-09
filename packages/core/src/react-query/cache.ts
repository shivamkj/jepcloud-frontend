// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

import { queryClient } from '.'

interface queryData {
  id: string | number
}

export function updateItem<T extends queryData>(key: string[], update: (data: T | undefined) => T) {
  queryClient.setQueryData<T>(key, update)
}

export async function updateListItem<T extends queryData>(key: string[], update: (data: T | undefined) => T) {
  let updatedItem: T | undefined
  const id = key[key.length - 1]

  // Get the current query data
  const listQueryKey = key.slice(0, key.length - 1)
  const cachedValue = queryClient.setQueryData<T[]>(listQueryKey, (oldData) => {
    // If no cache data exists return
    if (oldData == null) return

    // Replace the item in the cache list, (used for update)
    const updatedList = oldData.map((item) => {
      if (item.id == id) {
        updatedItem = update(item)
        return updatedItem
      }
      return item
    })

    // Add item to the cache list, on inserting new item (when item not found in existing list)
    if (updatedItem == null) {
      updatedItem = update(undefined)
      updatedList.push(updatedItem)
    }

    return updatedList
  })

  // Invalidate cache, if it null or empty
  if (cachedValue == null) {
    await queryClient.invalidateQueries({ queryKey: listQueryKey })
  }

  // Also update the individual item query if present
  if (queryClient.getQueryData<T>(key) != null) {
    queryClient.setQueryData<T>(key, updatedItem)
  }
}

export function removeQueries(key: string[]) {
  queryClient.removeQueries({ queryKey: key })
}
