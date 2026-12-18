.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1521 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1521 demo
grafico:
	./bin/ara1521 grafico > assets/grafico.svg
serve:
	./bin/ara1521 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1521 grafico > /tmp/ara1521-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1521-grafico-check.svg
	./bin/ara1521 demo > /dev/null
	./bin/ara1521 tally exemplo/votacao.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
