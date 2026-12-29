# OpenSolarBR

Planejamento solar residencial acessível, transparente e de código aberto para o Brasil.

OpenSolarBR nasce de uma necessidade familiar: entender propostas de energia solar no Brasil sem depender exclusivamente das estimativas comerciais de fornecedores. O objetivo é transformar essa experiência em uma ferramenta gratuita, independente e mantida pela comunidade.

**Estado atual:** protótipo funcional inicial. Ainda não há métricas públicas de adoção, integração com distribuidoras ou validação de resultados em instalações reais.

## Experimente

Abra `index.html` diretamente em um navegador moderno. Não precisa instalar nada, criar conta, subir servidor ou transmitir dados. Os valores iniciais são exemplos fictícios, não preços atuais do mercado.

- Compare duas propostas de instalação (preço, quantidade e potência dos painéis, manutenção).
- Estime a potência necessária, geração média, energia aproveitada e excedentes.
- Compare custo por kWp, economia bruta mensal, economia líquida anual e retorno simples.
- Exporte a comparação em CSV para compartilhar ou analisar em uma planilha.

O aplicativo é um HTML independente, sem dependências externas. As fórmulas estão isoladas no bloco `solar-core` e testadas com Node.js (18+).

```sh
node --test tests/solar.test.mjs
```

## Modelo e limitações

Os valores de irradiação devem ser obtidos para o local e plano dos painéis; a calculadora usa médias anuais. A geração mensal estimada é dada por:

```
kWp × horas de sol pleno/dia × (365/12) × desempenho global
```

A energia que recebe valor econômico é limitada ao consumo compensável fornecido. O excedente não é monetizado. O valor evitado por kWh é uma hipótese fornecida pelo usuário, e não uma tarifa oficial. A hipótese de consumo não compensável é uma aproximação, não uma regra regulatória universal.

Economia líquida anual = economia bruta mensal × 12 − manutenção anual.

Retorno simples = investimento inicial / economia líquida anual, quando positiva.

Não são modelados financiamento, inflação, mudanças nas regras de compensação, perfil horário, sazonalidade, degradação, substituição de inversor, custos de rede, impostos ou créditos acumulados. O resultado não é projeto elétrico, previsão da conta, recomendação de compra nem garantia de retorno. Confirme condições reais com distribuidora e profissional habilitado.

### Referências

- [CRESESB/CEPEL: SunData](https://cresesb.cepel.br/index.php?section=sundata), fonte de dados de irradiação solar.
- [CRESESB/CEPEL: Manual de Engenharia para Sistemas Fotovoltaicos (2014)](https://cresesb.cepel.br/publicacoes/download/Manual_de_Engenharia_FV_2014.pdf), contexto técnico do modelo de horas de sol pleno.
- [ANEEL: Micro e Minigeração Distribuída](https://www.gov.br/aneel/pt-br/assuntos/geracao-distribuida), contexto regulatório e regras de compensação.

## Próximos passos

- [ ] Dados de irradiação por município e geração por mês.
- [ ] Cenários de autoconsumo, créditos e regras aplicáveis à distribuidora.
- [ ] Validação com medições anonimizadas de sistemas reais.
- [ ] Comparação de garantias, vida útil e custos de substituição.
- [ ] Análise de sensibilidade, financiamento e fluxo de caixa.
- [ ] Melhorias de acessibilidade e documentação comunitária.

## Contribuindo

Sugestões, correções e exemplos anonimizados são bem-vindos. Consulte [CONTRIBUTING.md](CONTRIBUTING.md).

Licença [MIT](LICENSE).

---

## English summary

OpenSolarBR is an early-stage, open-source residential solar planning tool for Brazil. It grew out of a family's need to compare solar installation quotes and aims to help Brazilian households make more informed decisions using transparent assumptions and reproducible estimates. The current prototype compares two manually entered proposals and is not a regulated billing simulator or financial guarantee. It runs locally without external dependencies, and its calculation code is covered by automated tests.
