# IgxGrid 選択されている行のデータを取得する方法

IgxGrid で選択されている行のデータを取得して、画面に表示するサンプルです。
`selectedRows` で選択行の ID の配列を取得し、その各要素に対して `getRowData` を呼び出すと、選択行のデータが取得できます。

詳しい解説は、KB 記事「[IgxGrid 選択されている行のデータを取得する方法](https://kb.jp.infragistics.com/?p=6054)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで、`selectedRows` と `getRowData` を使って選択行のデータを集める `getSelectedRowData` メソッドです。
- [src/app/home/home.html](src/app/home/home.html): 複数行を選択できる IgxGrid (`rowSelection="multiple"`) と、取得したデータの表示を配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
