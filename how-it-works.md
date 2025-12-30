Browser loads index.html
↓
Script loads main.tsx
↓
main.tsx renders <App />
↓
<App /> renders JSX
↓
JSX becomes HTML inside #root


🧠 Mapping to your Java backend brain
| Java Backend  | React Frontend |
| ------------- | -------------- |
| `main()`      | `main.tsx`     |
| Controller    | App.tsx        |
| HTML template | JSX            |
| Server        | Browser        |


Mapping to Java backend thinking
| Java              | React            |
| ----------------- | ---------------- |
| DTO               | State object     |
| Controller method | `handleSubmit()` |
| HTML form         | JSX              |
| Request body      | Logged object    |

