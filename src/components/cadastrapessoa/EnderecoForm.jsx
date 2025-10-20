import React, { useState } from "react";
import { Form, Input, Row, Col, Select, message, Spin } from "antd";

const { Option } = Select;

function EnderecoForm({ form }) {
  const [carregando, setCarregando] = useState(false);  // informa se a requisição do cep está em andamento
  const [cep, setCep] = useState("");  

  async function buscarCEP(valor) {   
    const cepNumerico = valor.replace(/\D/g, "");   // remove tudo que não for número do valor digitado em CEP
    if (cepNumerico.length !== 8) return;   

    setCarregando(true);
    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cepNumerico}/json/`);    // faz uma busca no site ViaCEP
      const dados = await resposta.json();    // await pausa a função, até chegar a resposta

      if (dados.erro) {
        message.error("CEP não encontrado!");   // 
        return;
      }

       form.setFieldsValue({
        endereco: {
          logradouro: dados.logradouro,
          bairro: dados.bairro,
          cidade: dados.localidade,
          uf: dados.uf,
        },
      });

      message.success("Endereço preenchido automaticamente!");
    } catch (erro) {
      message.error("Erro ao buscar o CEP!");
    } finally {
      setCarregando(false);
    }
  }

    function handleChange(e) {
    const valor = e.target.value;
    setCep(valor);
    buscarCEP(valor); 
  }

  return (
    <Spin spinning={carregando}>
      <Form.Item
        label="CEP"
        name={["endereco", "cep"]}
        rules={[{ required: true, message: "Informe o CEP!" }]}
      >
        <Input
          placeholder="00000-000"
          maxLength={9}
          value={cep}
          onChange={handleChange} 
          
        />
      </Form.Item>

      <Form.Item
        label="Logradouro"
        name={["endereco", "logradouro"]}
        rules={[{ required: true, message: "Informe o logradouro!" }]}
      >
        <Input placeholder="Rua / Avenida" />
      </Form.Item>

      <Form.Item
        label="Bairro"
        name={["endereco", "bairro"]}
        rules={[{ required: true, message: "Informe o bairro!" }]}
      >
        <Input placeholder="Bairro" />
      </Form.Item>

      <Row gutter={8}>
        <Col span={13}>
          <Form.Item
            label="Cidade"
            name={["endereco", "cidade"]}
            rules={[{ required: true, message: "Informe a cidade!" }]}
          >
            <Input placeholder="Cidade" />
          </Form.Item>
        </Col>

        <Col span={3}>
          <Form.Item
            label="UF"
            name={["endereco", "uf"]}
            rules={[{ required: true, message: "Informe a UF!" }]}
          >
            <Input placeholder="UF" maxLength={2} />
          </Form.Item>
        </Col>

        <Col span={8}>
          <Form.Item
            label="Região"
            name={["endereco", "regiao"]}
            rules={[{ required: true, message: "Selecione a região!" }]}
          >
            <Select placeholder="Selecione">
              <Option value="Norte">Norte</Option>
              <Option value="Nordeste">Nordeste</Option>
              <Option value="Centro-Oeste">Centro-Oeste</Option>
              <Option value="Sudeste">Sudeste</Option>
              <Option value="Sul">Sul</Option>
            </Select>
          </Form.Item>
        </Col>
      </Row>
    </Spin>
  );
}

export default EnderecoForm;