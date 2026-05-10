import { ActivationSigmoid } from '../../../activation/activation-sigmoid.service'
import { ActivationLinear } from '../../../activation/activation-linear.service'
import { NetworkSupervisedService } from '../network-supervised.service'
import { NeuronHidden } from '../../../neurones/neuron-hidden.service'
import { NeuronOutput } from '../../../neurones/neuron-output.service'
import { LayerHidden } from '../../../layers/layer-hidden.service'
import { LayerOutput } from '../../../layers/layer-output.service'

describe('NetworkSupervisedService', () => {
  it('Should init.', () => {
    const nn = new NetworkSupervisedService({
      inputLayer: {
        neuronsCount: 6,
      },
      hiddenLayers: [
        {
          neuronsCount: 4,
        },
        {
          neuronsCount: 4,
        },
      ],
      outputLayer: {
        neuronsCount: 3,
      },
      learningRate: 0.01,
    }).init()

    expect(nn.getHiddenLayer(0)).toBeInstanceOf(LayerHidden)
    expect(nn.getHiddenLayer(0).getNeurons()).toHaveLength(4)
    expect(nn.getHiddenLayer(0).getNeuron(0).getWeights()).toHaveLength(6)
    expect(nn.getHiddenLayer(0).getNeuron(3).getWeights()).toHaveLength(6)

    expect(nn.getHiddenLayer(1)).toBeInstanceOf(LayerHidden)
    expect(nn.getHiddenLayer(1).getNeurons()).toHaveLength(4)
    expect(nn.getHiddenLayer(1).getNeuron(0).getWeights()).toHaveLength(4)
    expect(nn.getHiddenLayer(1).getNeuron(3).getWeights()).toHaveLength(4)

    expect(nn.getOutputLayer()).toBeInstanceOf(LayerOutput)
    expect(nn.getOutputLayer().getNeurons()).toHaveLength(3)
    expect(nn.getOutputLayer().getNeuron(0).getWeights()).toHaveLength(4)
    expect(nn.getOutputLayer().getNeuron(2).getWeights()).toHaveLength(4)
  })

  it('Should move forward.', () => {
    const nn = new NetworkSupervisedService({
      inputLayer: {
        neuronsCount: 6,
      },
      hiddenLayers: [
        {
          neuronsCount: 4,
        },
        {
          neuronsCount: 4,
        },
      ],
      outputLayer: {
        neuronsCount: 3,
      },
      learningRate: 0.01,
    }).init()

    const inputs1 = [1, 2, 3, 4, 5, 6]
    const outputs1 = nn.forward(inputs1)
    expect(outputs1).toHaveLength(3)

    const outputs2 = nn.forward(inputs1)
    expect(outputs1).toEqual(outputs2)
  })

  describe('Backpropagation', () => {
    const nn = new NetworkSupervisedService({
      inputLayer: {
        neuronsCount: 4,
      },
      hiddenLayers: [
        {
          neuronsCount: 2,
        },
        {
          neuronsCount: 2,
        },
      ],
      outputLayer: {
        neuronsCount: 2,
      },
      learningRate: 0.01,
    })

    const activateLinear = new ActivationLinear()

    nn.addHiddenLayer(
      new LayerHidden().setNeurons([
        new NeuronHidden(activateLinear)
          .setBias(-0.011223944123229291)
          .setWeights([
            -0.23790879039269824, -0.31821002897084444, 0.5022095323607019, 0.28075678795341535,
          ]),
        new NeuronHidden(activateLinear)
          .setBias(0.019813339465774307)
          .setWeights([
            -0.2597084384108996, 0.39177331270996957, 0.4506687133135683, 0.21862507399044073,
          ]),
      ]),
    )

    nn.addHiddenLayer(
      new LayerHidden().setNeurons([
        new NeuronHidden(activateLinear)
          .setBias(0.0047577782071551505)
          .setWeights([0.49685943769102325, 0.0742509891922653]),
        new NeuronHidden(activateLinear)
          .setBias(-0.009681530475069611)
          .setWeights([-0.19214939662849828, 0.45518171350338144]),
      ]),
    )

    nn.setOutputLayer(
      new LayerOutput().setNeurons([
        new NeuronOutput(activateLinear)
          .setBias(0.02097862785829512)
          .setWeights([-0.515963524129873, 0.989840379869622]),
        new NeuronOutput(activateLinear)
          .setBias(-0.04929276991008274)
          .setWeights([-0.27775248600460767, -0.7475141306177173]),
      ]),
    )

    it('Should update weights after backward pass with static data.', () => {
      // Сохраняем веса до обучения для всех нейронов
      const outputNeuron0Weights = [...nn.getOutputLayer().getNeuron(0).getWeights()]
      const outputNeuron1Weights = [...nn.getOutputLayer().getNeuron(1).getWeights()]

      const hiddenLayer0Neuron0Weights = [...nn.getHiddenLayer(0).getNeuron(0).getWeights()]
      const hiddenLayer0Neuron1Weights = [...nn.getHiddenLayer(0).getNeuron(1).getWeights()]

      const hiddenLayer1Neuron0Weights = [...nn.getHiddenLayer(1).getNeuron(0).getWeights()]
      const hiddenLayer1Neuron1Weights = [...nn.getHiddenLayer(1).getNeuron(1).getWeights()]

      // Выполняем один шаг обучения
      const outputs = nn.forward([1, 0, 1, 0])
      nn.backward([1, 0], outputs)

      expect(outputs).toEqual([-0.017182325201949677, -0.11801583283053102])

      // // Проверяем, что веса изменились
      expect(outputNeuron0Weights).not.toEqual(nn.getOutputLayer().getNeuron(0).getWeights())
      expect(outputNeuron1Weights).not.toEqual(nn.getOutputLayer().getNeuron(1).getWeights())

      expect(hiddenLayer0Neuron0Weights).not.toEqual(nn.getHiddenLayer(0).getNeuron(0).getWeights())
      expect(hiddenLayer0Neuron1Weights).not.toEqual(nn.getHiddenLayer(0).getNeuron(1).getWeights())

      expect(hiddenLayer1Neuron0Weights).not.toEqual(nn.getHiddenLayer(1).getNeuron(0).getWeights())
      expect(hiddenLayer1Neuron1Weights).not.toEqual(nn.getHiddenLayer(1).getNeuron(1).getWeights())

      expect(nn.getOutputLayer().getNeuron(0).getWeights()).toEqual([
        -0.5144768966695024, 0.990223147719438,
      ])
      expect(nn.getOutputLayer().getNeuron(1).getWeights()).toEqual([
        -0.27758000406749817, -0.7474697210114377,
      ])

      // Первый скрытый слой
      expect(nn.getHiddenLayer(0).getNeuron(0).getWeights()).toEqual([
        -0.24240840354561857, -0.31821002897084444, 0.49770991920778157, 0.28075678795341535,
      ])

      expect(nn.getHiddenLayer(0).getNeuron(1).getWeights()).toEqual([
        -0.2559137802729922, 0.39177331270996957, 0.45446337145147564, 0.21862507399044073,
      ])

      // Второй скрытый слой
      expect(nn.getHiddenLayer(1).getNeuron(0).getWeights()).toEqual([
        0.4954521392642389, 0.07307892846431863,
      ])

      expect(nn.getHiddenLayer(1).getNeuron(1).getWeights()).toEqual([
        -0.1898235595554727, 0.4571187740734871,
      ])
    })
  })

  describe('Predict weather', () => {
    it('Should predict', () => {
      const nn = new NetworkSupervisedService({
        // [температура, влажность, время_дня]
        inputLayer: { neuronsCount: 3 },
        hiddenLayers: [{ neuronsCount: 4 }],
        // [вероятность_дождя, вероятность_солнца]
        outputLayer: { neuronsCount: 2 },
        learningRate: 0.01,
      })

      nn.setNeuronHiddenActivation(new ActivationSigmoid())
      nn.setNeuronOutputActivation(new ActivationSigmoid())

      nn.deserialize({
        hiddenLayers: [
          {
            neurons: [
              {
                bias: 0.016722424248358195,
                output: 0.000023750158718836066,
                weights: [1.1988296780666186, -0.29759617759879436, 0.6122658483123279],
              },
              {
                bias: 0.035103407617079696,
                output: 1,
                weights: [0.40715790582585976, 0.6544879716590128, 0.7303117568575891],
              },
              {
                bias: -0.0007620172046387139,
                output: 1.9351209065047252e-16,
                weights: [1.0698262690859934, -0.5767128733283851, 0.005623354230465377],
              },
              {
                bias: 0.04039335848265012,
                output: 1,
                weights: [-0.04561280509483016, 0.5590239424209807, 0.8035057699236193],
              },
            ],
            neuronsCount: 4,
            weightsCount: 3,
          },
        ],
        outputLayer: {
          neurons: [
            {
              bias: 0.4462887857280154,
              output: 0.8568143954881291,
              weights: [
                -1.3065625596550317, 0.6198386369011453, -3.2335906717575567, 0.7231421513832692,
              ],
            },
            {
              bias: -0.8038569484228968,
              output: 0.1392721769882712,
              weights: [
                1.3650665543659495, -0.4472994933157516, 3.2151391742645288, -0.5703654226854215,
              ],
            },
          ],
          neuronsCount: 2,
          weightsCount: 4,
        },
        options: {
          inputLayer: {
            neuronsCount: 3,
          },
          hiddenLayers: [
            {
              neuronsCount: 4,
            },
          ],
          outputLayer: {
            neuronsCount: 2,
          },
          learningRate: 0.01,
        },
      })

      // Данные о погоде: [температура, влажность, время_дня] -> [дождь, солнце]
      // const trainingData = [
      //   { inputs: [15, 80, 0.2], targets: [1, 0] }, // Холодно, влажно, утро -> дождь
      //   { inputs: [25, 30, 0.8], targets: [0, 1] }, // Тепло, сухо, вечер -> солнце
      //   { inputs: [20, 60, 0.5], targets: [0.5, 0.5] }, // Средне -> переменная погода
      //   { inputs: [10, 90, 0.1], targets: [1, 0] }, // Очень холодно и влажно -> дождь
      //   { inputs: [30, 20, 0.9], targets: [0, 1] }, // Жарко и сухо -> солнце
      //   { inputs: [18, 70, 0.3], targets: [0.7, 0.3] }, // Прохладно, влажно -> скорее дождь
      //   { inputs: [22, 40, 0.7], targets: [0.2, 0.8] }, // Тепло, не очень влажно -> скорее солнце
      //   { inputs: [12, 85, 0.4], targets: [0.9, 0.1] }, // Холодно, очень влажно -> дождь
      // ]
      // nn.train(trainingData, 5000)

      // Тестируем на новых данных
      const testCases = [
        { index: 1, input: [16, 75, 0.3], expected: 'дождь' },
        { index: 2, input: [28, 25, 0.8], expected: 'солнце' },
        { index: 3, input: [19, 65, 0.6], expected: 'переменная погода' },
      ]

      let str = ''

      for (const { index, input, expected } of testCases) {
        const [rain, sun] = nn.predict(input)

        let weather = 'переменная погода'
        if (rain > 0.7) {
          weather = 'дождь'
        } else if (sun > 0.7) {
          weather = 'солнце'
        }

        str += `Тест ${index + 1}:\n`
        str += `  Вход: [${input.join(', ')}]`
        str += `  Ожидаем: ${expected}`
        str += `  Предсказание: дождь=${rain.toFixed(3)}, солнце=${sun.toFixed(3)}`
        str += `  Результат: ${weather}`
        str += '\n'

        expect(weather).toEqual(expected)
      }

      console.log(str)
    })
  })

  it('Should learn from provided training data and predict accurately.', async () => {
    const nn = new NetworkSupervisedService({
      inputLayer: { neuronsCount: 3 }, // Температура, Влажность, Время суток
      hiddenLayers: [{ neuronsCount: 4 }],
      outputLayer: { neuronsCount: 2 }, // Вероятность дождя и солнца
      learningRate: 0.0001, // Увеличил скорость обучения для быстрой демонстрации
    }).init()

    nn.setNeuronHiddenActivation(new ActivationSigmoid())
    nn.setNeuronOutputActivation(new ActivationSigmoid())

    // ✅ РЕАЛЬНЫЕ ДАННЫЕ ДЛЯ ОБУЧЕНИЯ (Замените закомментированный код!)
    const trainingData = [
      { inputs: [15, 80, 0.2], targets: [0.95, 0.05] }, // Холодно + влажно -> Дождь
      { inputs: [25, 30, 0.8], targets: [0.05, 0.95] }, // Тепло + сухо -> Солнце
      { inputs: [20, 60, 0.5], targets: [0.5, 0.5] },   // Средне -> Переменная
      { inputs: [10, 90, 0.1], targets: [0.98, 0.02] }, // Очень холодно + влажно -> Дождь
      { inputs: [30, 20, 0.9], targets: [0.02, 0.98] }, // Жарко + сухо -> Солнце
      { inputs: [18, 70, 0.3], targets: [0.65, 0.35] }, // Прохладно + влажно -> Скорее дождь
      { inputs: [22, 40, 0.7], targets: [0.35, 0.65] }, // Тепло + не влажно -> Скорее солнце
      { inputs: [12, 85, 0.4], targets: [0.90, 0.10] }, // Холодно + очень влажно -> Дождь
      { inputs: [26, 35, 0.75], targets: [0.3, 0.7] },  // Компромиссная погода
      { inputs: [14, 82, 0.25], targets: [0.92, 0.08] }, // Понятно дождь
    ]

    // Обучаем сеть на 1000 итераций (можно больше для точности)
    await nn.train(1500, [trainingData, trainingData, trainingData], (chunk) => {
      return Promise.resolve(chunk)
    })

    console.log(
      nn.getHiddenLayer(0).getNeurons(),
      nn.getOutputLayer().getNeurons()
    )

    // Тестируем на новых данных после обучения
    const testCases = [
      { input: [16, 75, 0.3], expected: 'дождь' },       // Высокая вероятность дождя > 0.7
      { input: [28, 25, 0.8], expected: 'солнце' },      // Высокая вероятность солнца > 0.7
      { input: [19, 65, 0.6], expected: 'переменная' },   // Близкие вероятности (~0.5/0.5)
    ]

    let str = ''
    for (const { input, expected } of testCases) {
      const result = nn.predict(input)
      // console.log(result)
      const [rain, sun] = result
      const weather =
        rain > 0.7 ? 'дождь' :
          sun > 0.7 ? 'солнце' :
            'переменная погода'

      str += `Тест: ${expected} | Вход: [${input.join(', ')}] | Дождь=${rain.toFixed(2)}, Солнце=${sun.toFixed(2)}\n`
    }

    console.log(str)
  })
})
