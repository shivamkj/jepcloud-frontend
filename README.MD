## Jepcloud Frontend

### Libraries

- **React** [Docs](https://react.dev/reference/react)
- **Tailwind CSS** [Docs](https://tailwindcss.com/docs/installation)
- **React Query** [Docs](https://tanstack.com/query/latest/docs/framework/react/overview)
- **React Hook Form** [Docs](https://www.react-hook-form.com/get-started)
- **Zustand** [Docs](https://zustand.docs.pmnd.rs/)

### Useful Commands

- Show all outdated packages: `pnpm outdated -r`
- Update all outdated packages: `pnpm update --latest -r`

### Notes

- Don't use react-query mutation for react-hook-form submit handler.
- Don't export warpped react-query function, becomes difficult to change option at sepcific instance, export api and keys only instead. This gives consumer flexibility to change option easily when required.
- For HMR (hot refresh), the file must export only react component, and not any other constant or object.
- While most input element use `...register('name')`, some custom elements like select input require `name="name"` instead.
- Some Input elements might need to pass options to register in case of array/deeply nested. Making required from schema won't work.
